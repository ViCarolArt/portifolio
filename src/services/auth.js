const jwt = require('jsonwebtoken');
const env = require('../config/env');
const Session = require('../models/Session');
const User = require('../models/User');
const { randomToken, sha256 } = require('../utils');

const REFRESH_MS = env.refreshDays * 24 * 60 * 60 * 1000;
const base = { httpOnly: true, sameSite: 'lax', secure: env.isProd };

const signAccess = (user) =>
  jwt.sign({ sub: String(user._id), role: user.role }, env.accessSecret, { algorithm: 'HS256', expiresIn: env.accessTtl });

function setCookies(res, access, refresh) {
  res.cookie('access', access, { ...base, maxAge: env.accessMs, path: '/' });
  res.cookie('refresh', refresh, { ...base, maxAge: REFRESH_MS, path: '/api/auth' });
}

function clearCookies(res) {
  res.clearCookie('access', { ...base, path: '/' });
  res.clearCookie('refresh', { ...base, path: '/api/auth' });
}

async function startSession(user, req, res) {
  const raw = randomToken();
  await Session.create({
    user: user._id,
    tokenHash: sha256(raw), // só o hash fica no banco
    userAgent: (req.get('user-agent') || '').slice(0, 200),
    expiresAt: new Date(Date.now() + REFRESH_MS),
  });
  setCookies(res, signAccess(user), raw);
}

// Renova a sessão trocando o refresh token (rotação). Reuso de token revogado derruba todas as sessões.
async function rotate(rawToken, req, res) {
  const session = await Session.findOne({ tokenHash: sha256(rawToken) });
  if (!session) return null;
  if (session.revokedAt) {
    await Session.updateMany({ user: session.user, revokedAt: null }, { revokedAt: new Date() });
    return null;
  }
  if (session.expiresAt < new Date()) return null;
  session.revokedAt = new Date();
  await session.save();
  const user = await User.findById(session.user);
  if (!user || user.status !== 'active') return null;
  await startSession(user, req, res);
  return user;
}

async function revoke(rawToken) {
  if (rawToken) await Session.updateOne({ tokenHash: sha256(rawToken), revokedAt: null }, { revokedAt: new Date() });
}

module.exports = { startSession, rotate, revoke, clearCookies };
