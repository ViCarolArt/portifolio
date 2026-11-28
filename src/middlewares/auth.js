const jwt = require('jsonwebtoken');
const env = require('../config/env');
const User = require('../models/User');
const { ApiError, asyncHandler } = require('../utils');

function tokenFrom(req) {
  if (req.cookies && req.cookies.access) return req.cookies.access;
  const h = req.headers.authorization;
  return h && h.startsWith('Bearer ') ? h.slice(7) : null;
}

// O papel (role) vem SEMPRE do banco de dados, nunca do token nem do frontend.
async function loadUser(req) {
  const token = tokenFrom(req);
  if (!token) return null;
  try {
    const payload = jwt.verify(token, env.accessSecret, { algorithms: ['HS256'] });
    const user = await User.findById(payload.sub);
    return user && user.status === 'active' ? user : null;
  } catch {
    return null;
  }
}

const optionalAuth = asyncHandler(async (req, _res, next) => {
  req.user = await loadUser(req);
  next();
});

const authenticate = asyncHandler(async (req, _res, next) => {
  const user = await loadUser(req);
  if (!user) throw new ApiError(401, 'Autenticação necessária.');
  req.user = user;
  next();
});

const requireRole = (...roles) => (req, _res, next) => {
  if (!req.user) return next(new ApiError(401, 'Autenticação necessária.'));
  if (!roles.includes(req.user.role)) return next(new ApiError(403, 'Você não tem permissão para esta ação.'));
  next();
};

const isAdmin = (req) => Boolean(req.user && req.user.role === 'ADMIN');

module.exports = { optionalAuth, authenticate, requireRole, isAdmin };
