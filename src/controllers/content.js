const crud = require('./crud');
const Subject = require('../models/Subject');
const Class = require('../models/Class');
const Activity = require('../models/Activity');
const Event = require('../models/Event');
const Comment = require('../models/Comment');
const Like = require('../models/Like');
const { ApiError, slugify } = require('../utils');

async function uniqueSlug(base) {
  let slug = slugify(base);
  let n = 1;
  while (await Subject.exists({ slug })) slug = `${slugify(base)}-${++n}`;
  return slug;
}

const subjects = crud(Subject, {
  targetType: 'Subject',
  sort: { nome: 1 },
  filterKeys: ['semester'],
  beforeCreate: async (data) => ({ ...data, slug: await uniqueSlug(data.sigla || data.nome) }),
  // Apagar uma matéria apaga as aulas dela (e os comentários e curtidas delas).
  afterDelete: async (subject) => {
    const classes = await Class.find({ subject: subject._id }).select('_id');
    const ids = classes.map((c) => c._id);
    await Promise.all([
      Comment.deleteMany({ targetType: 'Class', targetId: { $in: ids } }),
      Like.deleteMany({ targetType: 'Class', targetId: { $in: ids } }),
      Class.deleteMany({ subject: subject._id }),
      Activity.updateMany({ subject: subject._id }, { $unset: { subject: 1 } }),
    ]);
  },
});

const classes = crud(Class, {
  targetType: 'Class',
  sort: { data: 1 },
  filterKeys: ['subject'],
  populate: { path: 'subject', select: 'nome sigla slug' },
  beforeCreate: async (data) => {
    if (!(await Subject.exists({ _id: data.subject }))) throw new ApiError(400, 'Matéria inexistente.');
    return data;
  },
});

const activities = crud(Activity, {
  targetType: 'Activity',
  sort: { data: -1, createdAt: -1 },
  filterKeys: ['subject', 'class', 'progresso'],
  populate: { path: 'subject', select: 'nome sigla slug' },
});

const events = crud(Event, {
  targetType: 'Event',
  sort: { data: -1, createdAt: -1 },
});

module.exports = { subjects, classes, activities, events };
