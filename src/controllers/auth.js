const bcrypt = require('bcryptjs');
const env = require('../config/env');
const User = require('../models/User');
const { ApiError, asyncHandler } = require('../utils');
const svc = require('../services/auth');

const DUMMY_HASH = bcrypt.hashSync('senha-falsa-para-igualar-o-tempo', env.bcryptRounds);

const register = asyncHandler(async (req, res) => {
  const { nome, email, password, role, teacher } = req.body;
  if (await User.exists({ email })) throw new ApiError(409, 'Não foi possível concluir o cadastro com estes dados.');
  
  const user = await User.create({
    nome,
    email,
    passwordHash: await bcrypt.hash(password, env.bcryptRounds),
    role, // STUDENT ou TEACHER
    teacher: role === 'TEACHER' ? teacher : undefined,
    // ALTERAÇÃO AQUI: Se for professor, nasce como 'active'. Se quiser que ele espere aprovação, mude para 'pending'.
    status: 'active', 
  });
  
  res.status(201).json({
    usuario: user,
    mensagem: 'Cadastro concluído. Faça login.',
  });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+passwordHash');
  const ok = await bcrypt.compare(password, user ? user.passwordHash : DUMMY_HASH);
  
  if (!user || !ok) throw new ApiError(401, 'E-mail ou senha incorretos.');
  
  // ALTERAÇÃO AQUI: Só bloqueia se o status for explicitamente 'blocked' ou 'pending'.
  // Como mudamos o registro para 'active', ou se você aprovar manualmente, ele vai entrar.
  if (user.status === 'blocked') {
    throw new ApiError(403, 'Esta conta está bloqueada.');
  }
  
  if (user.status === 'pending') {
    throw new ApiError(403, 'Seu cadastro ainda aguarda aprovação.');
  }
  
  // Se o status for 'active' ou 'APPROVED', ele passa e loga normalmente.
  
  user.lastLoginAt = new Date();
  await user.save();
  await svc.startSession(user, req, res);
  res.json({ usuario: user });
});

const refresh = asyncHandler(async (req, res) => {
  const raw = req.cookies && req.cookies.refresh;
  const user = raw ? await svc.rotate(raw, req, res) : null;
  if (!user) {
    svc.clearCookies(res);
    throw new ApiError(401, 'Sessão expirada. Faça login novamente.');
  }
  res.json({ usuario: user });
});

const logout = asyncHandler(async (req, res) => {
  await svc.revoke(req.cookies && req.cookies.refresh);
  svc.clearCookies(res);
  res.json({ ok: true });
});

const me = (req, res) => res.json({ usuario: req.user });

const setTheme = asyncHandler(async (req, res) => {
  req.user.preferences = { theme: req.body.theme };
  await req.user.save();
  res.json({ usuario: req.user });
});

module.exports = { register, login, refresh, logout, me, setTheme };
