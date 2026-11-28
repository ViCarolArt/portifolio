require('dotenv').config();

const nodeEnv = process.env.NODE_ENV || 'development';

const env = {
  nodeEnv,
  isProd: nodeEnv === 'production',
  isTest: nodeEnv === 'test',
  port: Number(process.env.PORT) || 3000,
  mongoUri: process.env.MONGODB_URI,
  accessSecret: process.env.JWT_ACCESS_SECRET,
  accessTtl: `${Number(process.env.ACCESS_TOKEN_MINUTES) || 15}m`,
  accessMs: (Number(process.env.ACCESS_TOKEN_MINUTES) || 15) * 60 * 1000,
  refreshDays: Number(process.env.REFRESH_TOKEN_DAYS) || 7,
  bcryptRounds: nodeEnv === 'test' ? 4 : 12,
  rateLimitDisabled: nodeEnv === 'test' || process.env.RATE_LIMIT_DISABLED === '1',
  clientOrigins: (process.env.CLIENT_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean),
};

// Chamado só ao iniciar o servidor: falha cedo e com mensagem clara.
env.validate = () => {
  const missing = [];
  if (!env.mongoUri) missing.push('MONGODB_URI');
  if (!env.accessSecret || env.accessSecret.length < 32) missing.push('JWT_ACCESS_SECRET (mínimo 32 caracteres)');
  if (missing.length) {
    throw new Error(`Variáveis de ambiente ausentes ou inválidas: ${missing.join(', ')}. Veja o .env.example.`);
  }
};

module.exports = env;
