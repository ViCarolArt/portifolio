const Comment = require('../models/Comment');
const Like = require('../models/Like');
const Subject = require('../models/Subject');
const Class = require('../models/Class');
const Activity = require('../models/Activity');
const { ApiError, asyncHandler, isObjectId } = require('../utils');
const { isAdmin } = require('../middlewares/auth');

const MODELS = { Subject, Class, Activity }; // os demais módulos entram nas próximas etapas

// O conteúdo precisa existir e estar publicado (a administradora pode interagir com rascunhos).
async function assertTarget(req, targetType, targetId) {
  const Model = MODELS[targetType];
  if (!Model) throw new ApiError(400, 'Este tipo de conteúdo ainda não aceita interações.');
  const filter = { _id: targetId };
  if (!isAdmin(req)) filter.status = 'published';
  if (!(await Model.exists(filter))) throw new ApiError(404, 'Conteúdo não encontrado.');
}

const listComments = asyncHandler(async (req, res) => {
  const { targetType, targetId } = req.query;
  if (!MODELS[targetType] || !isObjectId(targetId)) throw new ApiError(400, 'Informe targetType e targetId válidos.');
  const filter = { targetType, targetId };
  if (!isAdmin(req)) filter.hidden = false;
  const itens = await Comment.find(filter).sort({ createdAt: 1 }).populate('author', 'nome role');
  res.json({ itens });
});

const createComment = asyncHandler(async (req, res) => {
  const { targetType, targetId, texto } = req.body;
  await assertTarget(req, targetType, targetId);
  const comment = await Comment.create({ author: req.user._id, targetType, targetId, texto });
  res.status(201).json(await comment.populate('author', 'nome role'));
});

const updateComment = asyncHandler(async (req, res) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) throw new ApiError(404, 'Comentário não encontrado.');
  // Só o autor edita o próprio comentário.
  if (String(comment.author) !== String(req.user._id)) throw new ApiError(403, 'Você só pode editar seus próprios comentários.');
  comment.texto = req.body.texto;
  comment.editedAt = new Date();
  await comment.save();
  res.json(comment);
});

const deleteComment = asyncHandler(async (req, res) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) throw new ApiError(404, 'Comentário não encontrado.');
  if (String(comment.author) !== String(req.user._id) && !isAdmin(req)) {
    throw new ApiError(403, 'Você só pode excluir seus próprios comentários.');
  }
  await comment.deleteOne();
  res.json({ ok: true });
});

const likeSummary = async (targetType, targetId, user) => ({
  count: await Like.countDocuments({ targetType, targetId }),
  liked: user ? Boolean(await Like.exists({ user: user._id, targetType, targetId })) : false,
});

const getLikes = asyncHandler(async (req, res) => {
  const { targetType, targetId } = req.query;
  res.json(await likeSummary(targetType, targetId, req.user));
});

const addLike = asyncHandler(async (req, res) => {
  const { targetType, targetId } = req.body;
  await assertTarget(req, targetType, targetId);
  try {
    await Like.create({ user: req.user._id, targetType, targetId });
  } catch (e) {
    if (e.code !== 11000) throw e; // já curtiu: resposta idempotente, sem duplicar
  }
  res.json(await likeSummary(targetType, targetId, req.user));
});

const removeLike = asyncHandler(async (req, res) => {
  const { targetType, targetId } = req.query;
  await Like.deleteOne({ user: req.user._id, targetType, targetId });
  res.json(await likeSummary(targetType, targetId, req.user));
});

module.exports = { listComments, createComment, updateComment, deleteComment, getLikes, addLike, removeLike };
