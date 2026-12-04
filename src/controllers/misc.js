const User = require('../models/User');
const PersonalTask = require('../models/PersonalTask');
const Subject = require('../models/Subject');
const Class = require('../models/Class');
const Activity = require('../models/Activity');
const { ApiError, asyncHandler } = require('../utils');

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

// ---- Solicitações de professores (somente ADMIN)

// Lista professores aguardando aprovação
const listPendingTeachers = asyncHandler(async (_req, res) => {
  const professores = await User.find({
    role: 'TEACHER',
    status: 'PENDING', // <-- CORRIGIDO PARA MAIÚSCULO
  }).sort({ createdAt: -1 });

  res.json({ itens: professores });
});

// Aprova um professor
const approveTeacher = asyncHandler(async (req, res) => {
  const professor = await User.findOneAndUpdate(
    {
      _id: req.params.id,
      role: 'TEACHER',
      status: 'PENDING', // <-- CORRIGIDO PARA MAIÚSCULO
    },
    {
      $set: { status: 'ACTIVE' }, // <-- CORRIGIDO PARA MAIÚSCULO (ou 'APPROVED')
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!professor) {
    throw new ApiError(404, 'Solicitação não encontrada ou já analisada.');
  }

  res.json({
    mensagem: 'Professor aprovado com sucesso!',
    professor,
  });
});

// Recusa um professor sem apagar o cadastro
const rejectTeacher = asyncHandler(async (req, res) => {
  const professor = await User.findOneAndUpdate(
    {
      _id: req.params.id,
      role: 'TEACHER',
      status: 'PENDING', // <-- CORRIGIDO PARA MAIÚSCULO
    },
    {
      $set: { status: 'BLOCKED' }, // <-- CORRIGIDO PARA MAIÚSCULO
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!professor) {
    throw new ApiError(404, 'Solicitação não encontrada ou já analisada.');
  }

  res.json({
    mensagem: 'Solicitação recusada.',
    professor,
  });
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
  listPendingTeachers,
  approveTeacher,
  rejectTeacher,
  tasks,
};
