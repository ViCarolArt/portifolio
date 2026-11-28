const h = require('./helpers');
const User = require('../src/models/User');

beforeAll(h.startDb);
afterAll(h.stopDb);
beforeEach(h.clearDb);

const base = { nome: 'Aluna Teste', email: 'aluna@teste.com', password: 'uma-senha-forte-123' };

describe('Cadastro', () => {
  test('cria STUDENT ativo e não devolve o hash da senha', async () => {
    const res = await h.request(h.app).post('/api/auth/register').send(base);
    expect(res.status).toBe(201);
    expect(res.body.usuario.role).toBe('STUDENT');
    expect(res.body.usuario.passwordHash).toBeUndefined();
    const saved = await User.findOne({ email: base.email }).select('+passwordHash');
    expect(saved.passwordHash).not.toBe(base.password); // senha guardada com hash
  });

  test('NÃO permite se cadastrar como ADMIN pelo frontend', async () => {
    const res = await h.request(h.app).post('/api/auth/register').send({ ...base, role: 'ADMIN' });
    expect(res.status).toBe(400);
    expect(await User.countDocuments({ role: 'ADMIN' })).toBe(0);
  });

  test('rejeita campos desconhecidos (ex.: status)', async () => {
    const res = await h.request(h.app).post('/api/auth/register').send({ ...base, status: 'active', isAdmin: true });
    expect(res.status).toBe(400);
  });

  test('professor exige dados e fica pendente', async () => {
    const sem = await h.request(h.app).post('/api/auth/register').send({ ...base, role: 'TEACHER' });
    expect(sem.status).toBe(400);
    const ok = await h.request(h.app).post('/api/auth/register').send({
      ...base, email: 'prof@teste.com', role: 'TEACHER',
      teacher: { instituicao: 'FATEC', areaAtuacao: 'Computação', disciplina: 'IHC' },
    });
    expect(ok.status).toBe(201);
    expect(ok.body.usuario.status).toBe('pending');
  });

  test('e-mail duplicado e senha curta são recusados', async () => {
    await h.request(h.app).post('/api/auth/register').send(base);
    expect((await h.request(h.app).post('/api/auth/register').send(base)).status).toBe(409);
    expect((await h.request(h.app).post('/api/auth/register').send({ ...base, email: 'b@teste.com', password: '123' })).status).toBe(400);
  });
});

describe('Login, sessão e logout', () => {
  test('login correto cria cookies httpOnly e permite /me', async () => {
    await h.createUser({ email: 'a@teste.com' });
    const agent = h.request.agent(h.app);
    const res = await agent.post('/api/auth/login').send({ email: 'a@teste.com', password: h.PASSWORD });
    expect(res.status).toBe(200);
    const cookies = res.headers['set-cookie'].join(';');
    expect(cookies).toMatch(/access=.*HttpOnly/i);
    expect(cookies).toMatch(/refresh=.*HttpOnly/i);
    expect((await agent.get('/api/auth/me')).body.usuario.email).toBe('a@teste.com');
  });

  test('senha errada e usuário inexistente dão a mesma resposta', async () => {
    await h.createUser({ email: 'a@teste.com' });
    const r1 = await h.request(h.app).post('/api/auth/login').send({ email: 'a@teste.com', password: 'errada-errada' });
    const r2 = await h.request(h.app).post('/api/auth/login').send({ email: 'x@teste.com', password: 'errada-errada' });
    expect(r1.status).toBe(401);
    expect(r2.status).toBe(401);
    expect(r1.body.erro).toBe(r2.body.erro);
  });

  test('professor pendente e conta bloqueada não entram', async () => {
    await h.createUser({ email: 'p@teste.com', role: 'TEACHER', status: 'pending' });
    await h.createUser({ email: 'b@teste.com', status: 'blocked' });
    for (const email of ['p@teste.com', 'b@teste.com']) {
      const res = await h.request(h.app).post('/api/auth/login').send({ email, password: h.PASSWORD });
      expect(res.status).toBe(403);
    }
  });

  test('sem login, /me responde 401; após logout a sessão não renova', async () => {
    expect((await h.request(h.app).get('/api/auth/me')).status).toBe(401);
    await h.createUser({ email: 'a@teste.com' });
    const agent = await h.loginAs('a@teste.com');
    expect((await agent.post('/api/auth/logout')).status).toBe(200);
    expect((await agent.get('/api/auth/me')).status).toBe(401);
    expect((await agent.post('/api/auth/refresh')).status).toBe(401);
  });

  test('refresh renova a sessão', async () => {
    await h.createUser({ email: 'a@teste.com' });
    const agent = await h.loginAs('a@teste.com');
    expect((await agent.post('/api/auth/refresh')).status).toBe(200);
    expect((await agent.get('/api/auth/me')).status).toBe(200);
  });

  test('preferência de tema fica salva no usuário', async () => {
    await h.createUser({ email: 'a@teste.com' });
    const agent = await h.loginAs('a@teste.com');
    const res = await agent.patch('/api/auth/me/theme').send({ theme: 'dark' });
    expect(res.body.usuario.preferences.theme).toBe('dark');
    expect((await agent.patch('/api/auth/me/theme').send({ theme: 'neon' })).status).toBe(400);
  });
});
