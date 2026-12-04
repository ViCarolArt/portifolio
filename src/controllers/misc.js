const User = require('../models/User');
const PersonalTask = require('../models/PersonalTask');
const Subject = require('../models/Subject');
const Class = require('../models/Class');
const Activity = require('../models/Activity');
const { ApiError, asyncHandler } = require('../utils');
const bcrypt = require('bcryptjs'); // Importação necessária para criptografar a senha

// ---- Dashboard
const stats = asyncHandler(async (_req, res) => {
  const pub = { status: 'published' };

  const [materias, aulas, atividades, porMateria] = await Promise.all([
    Subject.countDocuments(pub),
    Class.countDocuments(pub),
    Activity.countDocuments(pub),
    Class.aggregate([
      { $match: pub },
      { $group: { _id: '$subject', aulas: { $sum: 1 } } },
      {
        $lookup: {
          from: 'subjects',
          localField: '_id',
          foreignField: '_id',
          as: 's',
        },
      },
      { $unwind: '$s' },
      { $match: { 's.status': 'published' } },
      {
        $project: {
          _id: 0,
          nome: '$s.nome',
          sigla: '$s.sigla',
          aulas: 1,
        },
      },
      { $sort: { nome: 1 } },
    ]),
  ]);

  res.json({ materias, aulas, atividades, porMateria });
});

// ---- Usuários (somente ADMIN)
const listUsers = asyncHandler(async (_req, res) => {
  const usuarios = await User.find().sort({ createdAt: -1 });
  res.json({ itens: usuarios });
});

const setUserStatus = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    throw new ApiError(404, 'Usuário não encontrado.');
  }

  if (user.role === 'ADMIN') {
    throw new ApiError(400, 'A conta de administradora não pode ser alterada aqui.');
  }

  user.status = req.body.status;
  await user.save();

  res.json(user);
});

// ---- Gerenciamento de Usuários (NOVAS FUNÇÕES)

// Alterar senha de um usuário
const updateUserPassword = asyncHandler(async (req, res) => {
  const { password } = req.body;

  if (!password || password.length < 6) {
    throw new ApiError(400, 'A senha deve ter pelo menos 6 caracteres.');
  }

  const user = await User.findById(req.params.id);

  if (!user) {
    throw new ApiError(404, 'Usuário não encontrado.');
  }

  // Gera o hash da nova senha
  const salt = await bcrypt.genSalt(10);
  user.passwordHash = await bcrypt.hash(password, salt);

  await user.save();

  res.json({ mensagem: 'Senha atualizada com sucesso.' });
});

// Excluir um usuário
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    throw new ApiError(404, 'Usuário não encontrado.');
  }

  if (user.role === 'ADMIN') {
    throw new ApiError(400, 'A conta de administradora não pode ser apagada.');
  }

  await user.deleteOne();
  res.json({ mensagem: 'Usuário apagado com sucesso.' });
});

// ---- Solicitações de professores (Mantido caso queira usar no futuro)
const listPendingTeachers = asyncHandler(async (_req, res) => {
  const professores = await User.find({ role: 'TEACHER' }).sort({ createdAt: -1 });
  res.json({ itens: professores });
});

const approveTeacher = asyncHandler(async (req, res) => {
  const professor = await User.findOneAndUpdate(
    { _id: req.params.id, role: 'TEACHER' },
    { $set: { status: 'active' } },
    { new: true, runValidators: true }
  );
  if (!professor) throw new ApiError(404, 'Professor não encontrado.');
  res.json({ mensagem: 'Professor aprovado!', professor });
});

const rejectTeacher = asyncHandler(async (req, res) => {
  const professor = await User.findOneAndUpdate(
    { _id: req.params.id, role: 'TEACHER' },
    { $set: { status: 'blocked' } },
    { new: true, runValidators: true }
  );
  if (!professor) throw new ApiError(404, 'Professor não encontrado.');
  res.json({ mensagem: 'Solicitação recusada.', professor });
});

// ---- Agenda pessoal
const tasks = {
  list: asyncHandler(async (req, res) => {
    const filter = { owner: req.user._id };

    if (req.query.concluido !== undefined) {
      filter.concluido = req.query.concluido === 'true';
    }

    res.json({
      itens: await PersonalTask.find(filter).sort({
        concluido: 1,
        data: 1,
      }),
    });
  }),

  create: asyncHandler(async (req, res) => {
    const tarefa = await PersonalTask.create({
      ...req.body,
      owner: req.user._id,
    });

    res.status(201).json(tarefa);
  }),

  update: asyncHandler(async (req, res) => {
    const doc = await PersonalTask.findOneAndUpdate(
      {
        _id: req.params.id,
        owner: req.user._id,
      },
      {
        $set: req.body,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!doc) {
      throw new ApiError(404, 'Não encontrado.');
    }

    res.json(doc);
  }),

  remove: asyncHandler(async (req, res) => {
    const r = await PersonalTask.deleteOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!r.deletedCount) {
      throw new ApiError(404, 'Não encontrado.');
    }

    res.json({ ok: true });
  }),
};

module.exports = {
  stats,
  listUsers,
  setUserStatus,
  updateUserPassword, // <-- Exportado
  deleteUser,         // <-- Exportado
  listPendingTeachers,
  approveTeacher,
  rejectTeacher,
  tasks,
};
