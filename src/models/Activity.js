const mongoose = require('mongoose');

const linkSchema = new mongoose.Schema(
  { label: { type: String, trim: true, maxlength: 120 }, url: { type: String, required: true, trim: true, maxlength: 600 } },
  { _id: false }
);

const activitySchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true, trim: true, maxlength: 160 },
    descricao: { type: String, maxlength: 5000 },
    comentarioPessoal: { type: String, maxlength: 3000 },
    avaliacao: { type: Number, min: 1, max: 5 },
    data: Date,
    subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
    class: { type: mongoose.Schema.Types.ObjectId, ref: 'Class' },
    capaUrl: { type: String, trim: true, maxlength: 600 },
    links: [linkSchema],
    progresso: { type: String, enum: ['pendente', 'em_andamento', 'concluida'], default: 'pendente' },
    status: { type: String, enum: ['draft', 'published'], default: 'draft' },
    legacyId: { type: String, sparse: true },
  },
  { timestamps: true }
);

activitySchema.index({ subject: 1, data: -1 });

module.exports = mongoose.model('Activity', activitySchema);
