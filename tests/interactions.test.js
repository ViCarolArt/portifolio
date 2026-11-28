const h = require('./helpers');
const Subject = require('../src/models/Subject');
const Like = require('../src/models/Like');
const Comment = require('../src/models/Comment');

let alice, bob, admin, subject;

beforeAll(h.startDb);
afterAll(h.stopDb);
beforeEach(async () => {
  await h.clearDb();
  await h.createUser({ email: 'alice@teste.com' });
  await h.createUser({ email: 'bob@teste.com', role: 'TEACHER' });
  await h.createUser({ email: 'admin@teste.com', role: 'ADMIN' });
  [alice, bob, admin] = await Promise.all(['alice', 'bob', 'admin'].map((n) => h.loginAs(`${n}@teste.com`)));
  subject = await Subject.create({ nome: 'IHC', slug: 'ihc', status: 'published' });
});

const target = () => ({ targetType: 'Subject', targetId: String(subject._id) });

describe('5: curtidas', () => {
  test('curtir duas vezes não duplica', async () => {
    const r1 = await alice.post('/api/likes').send(target());
    const r2 = await alice.post('/api/likes').send(target());
    expect(r1.body).toEqual({ count: 1, liked: true });
    expect(r2.body).toEqual({ count: 1, liked: true });
    expect(await Like.countDocuments()).toBe(1);
  });

  test('cliques simultâneos continuam gerando uma única curtida', async () => {
    await Promise.all(Array.from({ length: 8 }, () => alice.post('/api/likes').send(target())));
    expect(await Like.countDocuments()).toBe(1);
  });

  test('cada usuário conta uma vez; descurtir remove; visitante não curte', async () => {
    await alice.post('/api/likes').send(target());
    await bob.post('/api/likes').send(target());
    expect((await h.request(h.app).get('/api/likes').query(target())).body.count).toBe(2);
    expect((await alice.delete('/api/likes').query(target())).body).toEqual({ count: 1, liked: false });
    expect((await h.request(h.app).post('/api/likes').send(target())).status).toBe(401);
  });

  test('não curte conteúdo inexistente ou rascunho', async () => {
    const draft = await Subject.create({ nome: 'R', slug: 'r', status: 'draft' });
    expect((await alice.post('/api/likes').send({ targetType: 'Subject', targetId: String(draft._id) })).status).toBe(404);
  });
});

describe('4: comentários', () => {
  test('autenticado comenta; visitante não', async () => {
    expect((await alice.post('/api/comments').send({ ...target(), texto: 'Ótima aula!' })).status).toBe(201);
    expect((await h.request(h.app).post('/api/comments').send({ ...target(), texto: 'anônimo' })).status).toBe(401);
    const lista = await h.request(h.app).get('/api/comments').query(target());
    expect(lista.body.itens).toHaveLength(1);
    expect(lista.body.itens[0].author.nome).toBeDefined();
  });

  test('ninguém edita ou exclui comentário de outra pessoa', async () => {
    const c = (await alice.post('/api/comments').send({ ...target(), texto: 'da Alice' })).body;
    expect((await bob.put(`/api/comments/${c._id}`).send({ texto: 'hackeado' })).status).toBe(403);
    expect((await bob.delete(`/api/comments/${c._id}`)).status).toBe(403);
    expect((await Comment.findById(c._id)).texto).toBe('da Alice');
  });

  test('autor edita e exclui o próprio; admin modera qualquer um', async () => {
    const c = (await alice.post('/api/comments').send({ ...target(), texto: 'original' })).body;
    expect((await alice.put(`/api/comments/${c._id}`).send({ texto: 'editado' })).body.texto).toBe('editado');
    expect((await admin.put(`/api/comments/${c._id}`).send({ texto: 'admin edita' })).status).toBe(403); // admin só remove
    expect((await admin.delete(`/api/comments/${c._id}`)).status).toBe(200);
    const c2 = (await bob.post('/api/comments').send({ ...target(), texto: 'do Bob' })).body;
    expect((await bob.delete(`/api/comments/${c2._id}`)).status).toBe(200);
  });

  test('texto vazio ou longo demais é recusado', async () => {
    expect((await alice.post('/api/comments').send({ ...target(), texto: '   ' })).status).toBe(400);
    expect((await alice.post('/api/comments').send({ ...target(), texto: 'a'.repeat(2001) })).status).toBe(400);
  });
});
