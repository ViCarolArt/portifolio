const { ApiError } = require('../utils');

module.exports = (schema, where = 'body') => (req, _res, next) => {
  const result = schema.safeParse(req[where]);
  if (!result.success) {
    return next(
      new ApiError(400, 'Dados inválidos.', result.error.issues.map((i) => ({ campo: i.path.join('.'), mensagem: i.message })))
    );
  }
  req[where] = result.data;
  next();
};
