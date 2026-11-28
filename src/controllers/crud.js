const Comment = require('../models/Comment');
const Like = require('../models/Like');
const { ApiError, asyncHandler, isObjectId } = require('../utils');
const { isAdmin } = require('../middlewares/auth');

// Fábrica de CRUD: visitantes só veem "published"; a administradora vê tudo.
module.exports = function crud(Model, opts = {}) {
  const { filterKeys = [], sort = { createdAt: -1 }, populate, beforeCreate, afterDelete, targetType } = opts;
  const hasSlug = Boolean(Model.schema.path('slug'));
  const find = (q) => (populate ? q.populate(populate) : q);

  const list = asyncHandler(async (req, res) => {
    const filter = {};
    for (const key of filterKeys) if (req.query[key]) filter[key] = String(req.query[key]);
    if (!isAdmin(req)) filter.status = 'published';
    res.json({ itens: await find(Model.find(filter).sort(sort)) });
  });

  const getOne = asyncHandler(async (req, res) => {
    const id = req.params.idOrSlug;
    const query = isObjectId(id) ? { _id: id } : hasSlug ? { slug: String(id) } : null;
    if (!query) throw new ApiError(404, 'Não encontrado.');
    if (!isAdmin(req)) query.status = 'published';
    const doc = await find(Model.findOne(query));
    if (!doc) throw new ApiError(404, 'Não encontrado.');
    res.json(doc);
  });

  const create = asyncHandler(async (req, res) => {
    const data = beforeCreate ? await beforeCreate({ ...req.body }) : req.body;
    res.status(201).json(await Model.create(data));
  });

  const update = asyncHandler(async (req, res) => {
    const doc = await Model.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true, runValidators: true });
    if (!doc) throw new ApiError(404, 'Não encontrado.');
    res.json(doc);
  });

  const remove = asyncHandler(async (req, res) => {
    const doc = await Model.findById(req.params.id);
    if (!doc) throw new ApiError(404, 'Não encontrado.');
    if (afterDelete) await afterDelete(doc);
    if (targetType) await Promise.all([Comment.deleteMany({ targetType, targetId: doc._id }), Like.deleteMany({ targetType, targetId: doc._id })]);
    await doc.deleteOne();
    res.json({ ok: true });
  });

  return { list, getOne, create, update, remove };
};
