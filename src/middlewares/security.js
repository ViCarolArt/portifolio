const rateLimit = require('express-rate-limit');
const env = require('../config/env');
const { ApiError } = require('../utils');

// Remove chaves perigosas ($ e .) para evitar injeção de operadores NoSQL.
function clean(value) {
  if (Array.isArray(value)) return value.map(clean);
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (k.startsWith('$') || k.includes('.')) continue;
      out[k] = clean(v);
    }
    return out;
  }
  return value;
}

const sanitize = (req, _res, next) => {
  if (req.body) req.body = clean(req.body);
  if (req.query) req.query = clean(req.query);
  next();
};

// Defesa extra contra CSRF: em escritas, a origem declarada precisa ser a permitida.
const sameOrigin = (req, _res, next) => {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
  const origin = req.headers.origin;
  if (!origin) return next();
  const allowed = env.clientOrigins.length ? env.clientOrigins : [`${req.protocol}://${req.get('host')}`];
  if (!allowed.includes(origin)) return next(new ApiError(403, 'Origem não permitida.'));
  next();
};

const limiter = (windowMs, max, message) =>
  env.rateLimitDisabled
    ? (_req, _res, next) => next()
    : rateLimit({ windowMs, max, standardHeaders: true, legacyHeaders: false, message: { erro: message } });

const apiLimiter = limiter(15 * 60 * 1000, 600, 'Muitas requisições. Tente novamente em alguns minutos.');
const authLimiter = limiter(15 * 60 * 1000, 20, 'Muitas tentativas. Aguarde alguns minutos e tente de novo.');

module.exports = { sanitize, sameOrigin, apiLimiter, authLimiter };
