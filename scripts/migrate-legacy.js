/*
 * Migração segura do conteúdo acadêmico e dos eventos do portfólio antigo.
 * Padrão: simulação (sem gravar). Para gravar, use --apply explicitamente.
 * Nunca apaga documentos e nunca atualiza registros existentes.
 */
require('dotenv').config();

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const mongoose = require('mongoose');

const User = require('../src/models/User');
const Subject = require('../src/models/Subject');
const Class = require('../src/models/Class');
const Activity = require('../src/models/Activity');
const Event = require('../src/models/Event');

const ROOT = path.resolve(__dirname, '..');
const args = new Set(process.argv.slice(2));
const apply = args.has('--apply');
const dryRun = !apply;

if (args.has('--apply') && args.has('--dry-run')) {
  console.error('Use somente uma opção: --dry-run ou --apply.');
  process.exit(2);
}

const report = {
  mode: dryRun ? 'DRY-RUN — nenhuma gravação será feita' : 'APPLY — gravação habilitada',
  sourceCounts: {},
  summary: {},
  existingByLegacyId: [],
  reusedExisting: [],
  possibleDuplicates: [],
  invalid: [],
  failures: [],
  preservedImages: [],
  relationships: [],
};

function parseBrazilianDate(value, collection, legacyId) {
  if (value === undefined || value === null || String(value).trim() === '') return undefined;
  const raw = String(value).trim();
  const match = raw.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) {
    report.invalid.push({ collection, legacyId, field: 'data', value: raw, reason: 'Data não está no formato DD/MM/YYYY.' });
    return null;
  }
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    report.invalid.push({ collection, legacyId, field: 'data', value: raw, reason: 'Data brasileira inválida.' });
    return null;
  }
  return date;
}

function loadPortalData() {
  const file = path.join(ROOT, 'legacy', 'portal-data.js');
  const code = fs.readFileSync(file, 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { timeout: 5000, filename: 'legacy/portal-data.js' });
  if (!sandbox.window.PORTAL_DATA) throw new Error('PORTAL_DATA não foi encontrado em legacy/portal-data.js.');
  return JSON.parse(JSON.stringify(sandbox.window.PORTAL_DATA));
}

function plain(value) {
  return JSON.parse(JSON.stringify(value));
}

function addUniquePlan(list, entry, collection) {
  if (!entry.legacyId) {
    report.invalid.push({ collection, legacyId: null, reason: 'Registro sem ID original.' });
    return;
  }
  if (!entry.titulo && !entry.nome) {
    report.invalid.push({ collection, legacyId: entry.legacyId, reason: 'Registro sem título/nome.' });
    return;
  }
  if (list.some((item) => item.legacyId === entry.legacyId)) {
    report.possibleDuplicates.push({ collection, legacyId: entry.legacyId, reason: 'ID repetido dentro dos arquivos antigos; a segunda ocorrência não será importada.' });
    return;
  }
  list.push(entry);
}

function buildSourcePlan() {
  const dataPath = path.join(ROOT, 'legacy', 'data.json');
  const old = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  const portal = loadPortalData();

  const plan = { subjects: [], classes: [], activities: [], events: [] };
  const projectArrays = ['materias', 'provas'];
  for (const key of ['projetos', 'reflexoes', 'eventos']) {
    if (!Array.isArray(old[key])) throw new Error(`legacy/data.json: '${key}' não é uma lista válida.`);
  }
  for (const key of projectArrays) {
    if (!Array.isArray(portal[key])) throw new Error(`legacy/portal-data.js: '${key}' não é uma lista válida.`);
  }

  const classRefs = new Map();
  const subjectById = new Map((portal.materias || []).map((subject) => [String(subject.id), subject]));

  report.sourceCounts = {
    materias: portal.materias.length,
    aulas: portal.materias.reduce((total, s) => total + (Array.isArray(s.aulas) ? s.aulas.length : 0), 0),
    linksAtividadeNasAulas: portal.materias.reduce((total, s) => total + (s.aulas || []).filter((a) => a.atividade && a.atividade.url).length, 0),
    listasExercicios: portal.materias.reduce((total, s) => total + (s.exercicios || []).length, 0),
    provas: portal.provas.length,
    eventos: old.eventos.length,
  };

  for (const s of portal.materias) {
    if (!s.id || !s.nome) {
      report.invalid.push({ collection: 'materias', legacyId: s.id || null, reason: 'Matéria sem ID ou nome.' });
      continue;
    }
    addUniquePlan(plan.subjects, {
      legacyId: String(s.id),
      nome: s.nome,
      sigla: s.sigla || undefined,
      slug: `legado-${String(s.id).toLowerCase().replace(/[^a-z0-9-]/g, '-')}`,
      descricao: s.resumo || undefined,
      icone: s.icone || undefined,
      cor: s.cor || undefined,
      status: 'published',
      legacyData: plain(s),
    }, 'materias');

    for (const a of (s.aulas || [])) {
      const legacyId = String(a.id || '');
      const date = parseBrazilianDate(a.data, 'aulas', legacyId);
      if (!legacyId || !a.titulo || !date) {
        if (!legacyId || !a.titulo) report.invalid.push({ collection: 'aulas', legacyId: legacyId || null, reason: 'Aula sem ID, título ou data válida.' });
        continue;
      }
      const links = a.atividade && a.atividade.url
        ? [{ label: a.atividade.label || 'Atividade', url: a.atividade.url }]
        : [];
      addUniquePlan(plan.classes, {
        legacyId,
        subjectLegacyId: String(s.id),
        titulo: a.titulo,
        data: date,
        conteudo: a.conteudo || undefined,
        tags: Array.isArray(a.tags) ? a.tags : [],
        destaque: Boolean(a.destaque),
        prova: Boolean(a.prova),
        exercicio: Boolean(a.exercicio),
        categoria: a.prova ? 'prova' : (a.exercicio ? 'exercicio' : 'aula'),
        links,
        status: 'published',
        legacyData: plain(a),
      }, 'aulas');

      if (a.atividade && a.atividade.url) {
        const activityLegacyId = `atividade-aula:${legacyId}`;
        addUniquePlan(plan.activities, {
          legacyId: activityLegacyId,
          subjectLegacyId: String(s.id),
          classLegacyId: legacyId,
          titulo: `${a.titulo} — ${a.atividade.label || 'Atividade'}`,
          data: date,
          categoria: 'atividade-aula',
          links: [{ label: a.atividade.label || 'Atividade', url: a.atividade.url }],
          tags: Array.isArray(a.tags) ? a.tags : [],
          status: 'published',
          legacyData: plain(a.atividade),
        }, 'atividades');
      }
    }

    for (const [index, exercise] of (s.exercicios || []).entries()) {
      if (!exercise.url) {
        report.invalid.push({ collection: 'atividades', legacyId: `${s.id}:exercicio:${index + 1}`, reason: 'Lista de exercícios sem link; não foi inventado um endereço.' });
        continue;
      }
      addUniquePlan(plan.activities, {
        legacyId: `lista-exercicios:${s.id}:${index + 1}`,
        subjectLegacyId: String(s.id),
        titulo: exercise.label || `Lista de exercícios — ${s.sigla || s.id}`,
        categoria: 'lista-exercicios',
        links: [{ label: exercise.label || 'Lista de exercícios', url: exercise.url }],
        status: 'published',
        legacyData: plain(exercise),
      }, 'atividades');
    }
  }

  for (const exam of portal.provas) {
    const subject = subjectById.get(String(exam.materiaId));
    const date = parseBrazilianDate(exam.data, 'atividades', String(exam.id));
    if (!exam.id || !subject || !date) {
      if (!exam.id || !subject || !date) report.invalid.push({ collection: 'atividades', legacyId: exam.id || null, reason: 'Prova sem ID, matéria relacionada ou data válida.' });
      continue;
    }
    const oldStatus = String(exam.status || '').toLowerCase();
    const progresso = oldStatus.includes('conclu') ? 'concluida' : (oldStatus.includes('andamento') ? 'em_andamento' : 'pendente');
    addUniquePlan(plan.activities, {
      legacyId: String(exam.id),
      subjectLegacyId: String(exam.materiaId),
      titulo: `Prova — ${subject.sigla || subject.nome}`,
      data: date,
      descricao: exam.conteudo || undefined,
      categoria: 'prova',
      progresso,
      status: 'published',
      legacyData: plain(exam),
    }, 'atividades');
  }

  for (const e of old.eventos) {
    const legacyId = String(e.id || '');
    const date = parseBrazilianDate(e.data, 'eventos', legacyId);
    if (!legacyId || !e.titulo || (e.data && !date)) {
      if (!legacyId || !e.titulo) report.invalid.push({ collection: 'eventos', legacyId: legacyId || null, reason: 'Evento sem ID ou título.' });
      continue;
    }
    addUniquePlan(plan.events, {
      legacyId,
      titulo: e.titulo,
      data: date,
      resumo: e.resumo || undefined,
      avaliacao: e.avaliacao || undefined,
      link: e.link || undefined,
      imagem: e.imagem || undefined,
      documento: e.documento || undefined,
      documentoNome: e.documentoNome || undefined,
      status: 'published',
      legacyData: plain({ ...e, imagem: undefined }),
    }, 'eventos');
    if (e.imagem) {
      report.preservedImages.push({ collection: 'eventos', legacyId, titulo: e.titulo, characters: e.imagem.length });
    }
  }

  return { plan, classRefs };
}

function sameDateQuery(date) {
  return date ? { data: date } : { $or: [{ data: { $exists: false } }, { data: null }] };
}

async function findPotentialDuplicate(collection, Model, entry, refs = {}) {
  let query = null;
  if (collection === 'materias') {
    query = { $or: [{ nome: entry.nome }, ...(entry.sigla ? [{ sigla: entry.sigla }] : [])] };
  } else if (collection === 'aulas' && refs.subjectId) {
    query = { subject: refs.subjectId, titulo: entry.titulo, data: entry.data };
  } else if (collection === 'atividades' && (refs.subjectId || refs.classId)) {
    query = { titulo: entry.titulo };
    if (refs.subjectId) query.subject = refs.subjectId;
    if (refs.classId) query.class = refs.classId;
  } else if (collection === 'eventos') {
    query = { titulo: entry.titulo, ...sameDateQuery(entry.data) };
  }
  if (!query) return [];
  return Model.find(query).select('_id titulo nome sigla').limit(3).lean();
}

async function run() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI não está definida no .env local.');
  const { plan } = buildSourcePlan();
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 15000 });

  const adminCount = await User.countDocuments({ role: 'ADMIN', status: 'active' });
  if (!adminCount) throw new Error('Migração bloqueada: não existe uma conta ADMIN ativa no banco conectado.');

  const subjectRefs = new Map();
  const classRefs = new Map();
  const state = {
    materias: { toImport: 0, alreadyImported: 0, reused: 0, failures: 0 },
    aulas: { toImport: 0, alreadyImported: 0, reused: 0, failures: 0 },
    atividades: { toImport: 0, alreadyImported: 0, reused: 0, failures: 0 },
    eventos: { toImport: 0, alreadyImported: 0, reused: 0, failures: 0 },
  };

  async function importOne(collection, Model, entry, refs = {}) {
    const existing = await Model.findOne({ legacyId: entry.legacyId }).select('_id').lean();
    if (existing) {
      state[collection].alreadyImported++;
      report.existingByLegacyId.push({ collection, legacyId: entry.legacyId });
      return existing._id;
    }

    const duplicates = await findPotentialDuplicate(collection, Model, entry, refs);
    if (duplicates.length) {
      const detail = { collection, legacyId: entry.legacyId, titulo: entry.titulo || entry.nome, matches: duplicates.map((d) => String(d._id)) };
      report.possibleDuplicates.push(detail);
      if (duplicates.length === 1) {
        state[collection].reused++;
        report.reusedExisting.push(detail);
        return duplicates[0]._id;
      }
      return null;
    }

    if (dryRun) {
      state[collection].toImport++;
      return null;
    }

    const document = { ...entry };
    delete document.subjectLegacyId;
    delete document.classLegacyId;
    if (refs.subjectId) document.subject = refs.subjectId;
    if (refs.classId) document.class = refs.classId;
    try {
      const created = await Model.create(document);
      state[collection].toImport++;
      return created._id;
    } catch (error) {
      state[collection].failures++;
      report.failures.push({ collection, legacyId: entry.legacyId, titulo: entry.titulo || entry.nome, error: error.message });
      return null;
    }
  }

  for (const subject of plan.subjects) {
    try {
      const id = await importOne('materias', Subject, subject);
      if (id) subjectRefs.set(subject.legacyId, id);
      else if (dryRun) subjectRefs.set(subject.legacyId, `DRY:${subject.legacyId}`);
    } catch (error) {
      state.materias.failures++;
      report.failures.push({ collection: 'materias', legacyId: subject.legacyId, titulo: subject.nome, error: error.message });
    }
  }

  for (const lesson of plan.classes) {
    try {
      const subjectRef = subjectRefs.get(lesson.subjectLegacyId);
      if (!subjectRef) throw new Error(`Matéria ${lesson.subjectLegacyId} não foi resolvida.`);
      const subjectId = String(subjectRef).startsWith('DRY:') ? null : subjectRef;
      const id = await importOne('aulas', Class, lesson, { subjectId });
      if (id) classRefs.set(lesson.legacyId, id);
      else if (dryRun) classRefs.set(lesson.legacyId, `DRY:${lesson.legacyId}`);
      if (subjectRef) report.relationships.push({ tipo: 'aula-materia', aulaLegacyId: lesson.legacyId, materiaLegacyId: lesson.subjectLegacyId });
    } catch (error) {
      state.aulas.failures++;
      report.failures.push({ collection: 'aulas', legacyId: lesson.legacyId, titulo: lesson.titulo, error: error.message });
    }
  }

  for (const activity of plan.activities) {
    try {
      const subjectRef = subjectRefs.get(activity.subjectLegacyId);
      const classRef = activity.classLegacyId ? classRefs.get(activity.classLegacyId) : null;
      const subjectId = subjectRef && !String(subjectRef).startsWith('DRY:') ? subjectRef : null;
      const classId = classRef && !String(classRef).startsWith('DRY:') ? classRef : null;
      if (activity.subjectLegacyId && !subjectRef) throw new Error(`Matéria ${activity.subjectLegacyId} não foi resolvida.`);
      if (activity.classLegacyId && !classRef) throw new Error(`Aula ${activity.classLegacyId} não foi resolvida.`);
      const id = await importOne('atividades', Activity, activity, { subjectId, classId });
      if (activity.classLegacyId && subjectRef && classRef) {
        report.relationships.push({ tipo: 'atividade-aula-materia', atividadeLegacyId: activity.legacyId, aulaLegacyId: activity.classLegacyId, materiaLegacyId: activity.subjectLegacyId });
      } else if (activity.subjectLegacyId && subjectRef) {
        report.relationships.push({ tipo: 'atividade-materia', atividadeLegacyId: activity.legacyId, materiaLegacyId: activity.subjectLegacyId });
      }
    } catch (error) {
      state.atividades.failures++;
      report.failures.push({ collection: 'atividades', legacyId: activity.legacyId, titulo: activity.titulo, error: error.message });
    }
  }

  for (const event of plan.events) {
    try {
      await importOne('eventos', Event, event);
    } catch (error) {
      state.eventos.failures++;
      report.failures.push({ collection: 'eventos', legacyId: event.legacyId, titulo: event.titulo, error: error.message });
    }
  }

  report.summary = state;
  report.totals = Object.fromEntries(Object.entries(state).map(([key, value]) => [key, {
    novosOuPlanejados: value.toImport,
    jaExistentes: value.alreadyImported,
    reaproveitadosSemSobrescrever: value.reused,
    erros: value.failures,
  }]));
  report.relationshipCount = report.relationships.length;
  report.imageCount = report.preservedImages.length;

  console.log(JSON.stringify(report, null, 2));
  if (report.failures.length || report.invalid.length) process.exitCode = 1;
}

run()
  .catch((error) => {
    console.error(`[migrate:legacy] ${error.message}`);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState !== 0) await mongoose.disconnect().catch(() => {});
  });
