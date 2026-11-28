const { ApiError } = require('../utils');

// eslint-disable-next-line no-unused-vars
module.exports = (err, _req, res, _next) => {
  let e = err;
  if (e.name === 'CastError') e = new ApiError(400, 'Identificador inválido.');
  else if (e.code === 11000) e = new ApiError(409, 'Registro duplicado.');
  else if (e.name === 'ValidationError')
    e = new ApiError(400, 'Dados inválidos.', Object.values(e.errors).map((x) => ({ campo: x.path, mensagem: x.message })));
  else if (e.type === 'entity.parse.failed') e = new ApiError(400, 'JSON inválido.');

  const status = e.status || 500;
  if (status >= 500) console.error('[erro]', e.message); // sem dados do usuário nos logs
  res.status(status).json({ erro: status >= 500 ? 'Erro interno do servidor.' : e.message, detalhes: e.details });
};
