const { z } = require('zod');

const objectId = z.string().regex(/^[a-f\d]{24}$/i, 'Identificador inválido');
const url = z.string().trim().url().max(600);
const links = z.array(z.object({ label: z.string().trim().max(120).optional(), url })).max(50);
const status = z.enum(['draft', 'published']);
const text = (max) => z.string().max(max);

// .strict() rejeita campos desconhecidos (evita "mass assignment").
const register = z
  .object({
    nome: z.string().trim().min(2).max(120),
    email: z.string().trim().toLowerCase().email().max(160),
    password: z.string().min(10, 'A senha precisa ter ao menos 10 caracteres').max(72),
    role: z.enum(['STUDENT', 'TEACHER']).default('STUDENT'), // ADMIN nunca é aceito aqui
    teacher: z
      .object({
        instituicao: z.string().trim().min(2).max(160),
        areaAtuacao: z.string().trim().min(2).max(160),
        disciplina: z.string().trim().min(2).max(160),
      })
      .optional(),
  })
  .strict()
  .refine((v) => v.role !== 'TEACHER' || v.teacher, { message: 'Professores informam instituição, área e disciplina', path: ['teacher'] });

const login = z
  .object({ email: z.string().trim().toLowerCase().email(), password: z.string().min(1).max(72) })
  .strict();

const subject = z
  .object({
    nome: z.string().trim().min(2).max(140),
    sigla: z.string().trim().max(30).optional(),
    descricao: text(2000).optional(),
    semester: objectId.optional(),
    professor: z.string().trim().max(140).optional(),
    periodoLetivo: z.string().trim().max(40).optional(),
    capaUrl: url.optional(),
    conteudo: text(50000).optional(),
    links: links.optional(),
    status: status.optional(),
  })
  .strict();

const klass = z
  .object({
    subject: objectId,
    titulo: z.string().trim().min(2).max(160),
    data: z.coerce.date(),
    conteudo: text(50000).optional(),
    resumo: text(3000).optional(),
    anotacoes: text(20000).optional(),
    categoria: z.string().trim().max(60).optional(),
    links: links.optional(),
    concluida: z.boolean().optional(),
    revisarDepois: z.boolean().optional(),
    status: status.optional(),
  })
  .strict();

const activity = z
  .object({
    titulo: z.string().trim().min(2).max(160),
    descricao: text(5000).optional(),
    comentarioPessoal: text(3000).optional(),
    avaliacao: z.number().int().min(1).max(5).optional(),
    data: z.coerce.date().optional(),
    subject: objectId.optional(),
    class: objectId.optional(),
    capaUrl: url.optional(),
    links: links.optional(),
    progresso: z.enum(['pendente', 'em_andamento', 'concluida']).optional(),
    status: status.optional(),
  })
  .strict();

const personalTask = z
  .object({
    titulo: z.string().trim().min(2).max(160),
    descricao: text(3000).optional(),
    data: z.coerce.date().optional(),
    prioridade: z.enum(['baixa', 'media', 'alta']).optional(),
    categoria: z.string().trim().max(60).optional(),
    concluido: z.boolean().optional(),
    lembrete: z.coerce.date().optional(),
  })
  .strict();

const targets = ['Subject', 'Class', 'Activity', 'Project', 'Event', 'Article', 'BlogPost'];
const target = z.object({ targetType: z.enum(targets), targetId: objectId });
const commentCreate = target.extend({ texto: z.string().trim().min(1).max(2000) }).strict();
const commentUpdate = z.object({ texto: z.string().trim().min(1).max(2000) }).strict();
const theme = z.object({ theme: z.enum(['light', 'dark']) }).strict();
const userStatus = z.object({ status: z.enum(['active', 'pending', 'blocked']) }).strict();

module.exports = {
  register, login, subject, klass, activity, personalTask,
  target, commentCreate, commentUpdate, theme, userStatus,
  partial: (schema) => schema.partial(),
};
