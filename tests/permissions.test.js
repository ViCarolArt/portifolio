const h = require('./helpers');
const Subject = require('../src/models/Subject');
const Class = require('../src/models/Class');

let admin, student, teacher;

beforeAll(h.startDb);
afterAll(h.stopDb);
beforeEach(async () => {
  await h.clearDb();
  await h.createUser({ email: 'admin@teste.com', role: 'ADMIN' });
  await h.createUser({ email: 'aluna@teste.com', role: 'STUDENT' });
  await h.createUser({ email: 'prof@teste.com', role: 'TEACHER' });
  admin = await h.loginAs('admin@teste.com');
  student = await h.loginAs('aluna@teste.com');
  teacher = await h.loginAs('prof@teste.com');
});

const subjectBody = { nome: 'Interação Humano-Computador', sigla: 'IHC', status: 'published' };

describe('1 e 2: estudantes e professores NÃO alteram conteúdo nem rotas administrativas', () => {
  test.each([['estudante', () => student], ['professor', () => teacher]])('%s recebe 403', async (_n, who) => {
    const a = who();
    expect((await a.post('/api/subjects').send(subjectBody)).status).toBe(403);
    expect((await a.post('/api/activities').send({ titulo: 'x1' })).status).toBe(403);
    expect((await a.get('/api/users')).status).toBe(403);
    const s = await Subject.create({ nome: 'X', slug: 'x', status: 'published' });
    expect((await a.put(`/api/subjects/${s._id}`).send({ nome: 'Hack' })).status).toBe(403);
    expect((await a.delete(`/api/subjects/${s._id}`)).status).toBe(403);
    expect((await Subject.findById(s._id)).nome).toBe('X');
  });

  test('anônimo recebe 401 ao tentar escrever', async () => {
    expect((await h.request(h.app).post('/api/subjects').send(subjectBody)).status).toBe(401);
  });
});

describe('CRUD de matérias e aulas (ADMIN)', () => {
  test('cria, lista, busca por slug, edita e apaga em cascata', async () => {
    const created = await admin.post('/api/subjects').send(subjectBody);
    expect(created.status).toBe(201);
    expect(created.body.slug).toBe('ihc');

    const bySlug = await h.request(h.app).get('/api/subjects/ihc');
    expect(bySlug.status).toBe(200);

    const aula = await admin.post('/api/classes').send({ subject: created.body._id, titulo: 'Introdução', data: '2026-08-10', status: 'published' });
    expect(aula.status).toBe(201);

    expect((await admin.put(`/api/subjects/${created.body._id}`).send({ nome: 'IHC editada' })).body.nome).toBe('IHC editada');

    expect((await admin.delete(`/api/subjects/${created.body._id}`)).status).toBe(200);
    expect(await Class.countDocuments()).toBe(0); // aulas apagadas junto
  });

  test('não aceita campos desconhecidos nem matéria inexistente', async () => {
    expect((await admin.post('/api/subjects').send({ ...subjectBody, role: 'ADMIN' })).status).toBe(400);
    const fake = '64b000000000000000000000';
    expect((await admin.post('/api/classes').send({ subject: fake, titulo: 'Aula', data: '2026-08-10' })).status).toBe(400);
  });

  test('visitante só vê conteúdo publicado; admin vê rascunhos', async () => {
    await Subject.create({ nome: 'Publicada', slug: 'pub', status: 'published' });
    await Subject.create({ nome: 'Rascunho', slug: 'rasc', status: 'draft' });
    const visitante = await h.request(h.app).get('/api/subjects');
    expect(visitante.body.itens.map((s) => s.slug)).toEqual(['pub']);
    expect((await h.request(h.app).get('/api/subjects/rasc')).status).toBe(404);
    expect((await admin.get('/api/subjects')).body.itens).toHaveLength(2);
  });

  test('injeção NoSQL em filtros não vaza rascunhos', async () => {
    await Subject.create({ nome: 'Rascunho', slug: 'rasc', status: 'draft' });
    const res = await h.request(h.app).get('/api/subjects?status[$ne]=published');
    expect(res.body.itens).toHaveLength(0);
  });
});

describe('3: agenda pessoal privada', () => {
  test('anônimo 401, estudante 403, professor 403', async () => {
    expect((await h.request(h.app).get('/api/agenda')).status).toBe(401);
    expect((await student.get('/api/agenda')).status).toBe(403);
    expect((await teacher.get('/api/agenda')).status).toBe(403);
    expect((await student.post('/api/agenda').send({ titulo: 'invasão' })).status).toBe(403);
  });

  test('admin faz CRUD e só enxerga as próprias tarefas', async () => {
    const t = await admin.post('/api/agenda').send({ titulo: 'Estudar Mongo', prioridade: 'alta' });
    expect(t.status).toBe(201);
    expect((await admin.put(`/api/agenda/${t.body._id}`).send({ concluido: true })).body.concluido).toBe(true);
    expect((await admin.get('/api/agenda')).body.itens).toHaveLength(1);
    expect((await admin.delete(`/api/agenda/${t.body._id}`)).status).toBe(200);
  });
});

describe('Aprovação de professores e estatísticas', () => {
  test('admin aprova professor pendente, que então consegue entrar', async () => {
    const p = await h.createUser({ email: 'novo@teste.com', role: 'TEACHER', status: 'pending' });
    expect((await h.request(h.app).post('/api/auth/login').send({ email: 'novo@teste.com', password: h.PASSWORD })).status).toBe(403);
    expect((await admin.patch(`/api/users/${p._id}/status`).send({ status: 'active' })).status).toBe(200);
    expect((await h.request(h.app).post('/api/auth/login').send({ email: 'novo@teste.com', password: h.PASSWORD })).status).toBe(200);
  });

  test('stats conta apenas o publicado, com dados do banco', async () => {
    const s = await Subject.create({ nome: 'IHC', sigla: 'IHC', slug: 'ihc', status: 'published' });
    await Class.create({ subject: s._id, titulo: 'A', data: new Date(), status: 'published' });
    await Class.create({ subject: s._id, titulo: 'B', data: new Date(), status: 'draft' });
    const res = await h.request(h.app).get('/api/stats');
    expect(res.body).toMatchObject({ materias: 1, aulas: 1, atividades: 0 });
    expect(res.body.porMateria).toEqual([{ nome: 'IHC', sigla: 'IHC', aulas: 1 }]);
  });
});
