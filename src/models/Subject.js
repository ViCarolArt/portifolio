const mongoose = require('mongoose');

const linkSchema = new mongoose.Schema(
  { label: { type: String, trim: true, maxlength: 120 }, url: { type: String, required: true, trim: true, maxlength: 600 } },
  { _id: false }
);

const subjectSchema = new mongoose.Schema(
  {
    nome: { type: String, required: true, trim: true, maxlength: 140 },
    sigla: { type: String, trim: true, maxlength: 30 },
    slug: { type: String, required: true, unique: true, lowercase: true },
    descricao: { type: String, trim: true, maxlength: 2000 },
    icone: { type: String, trim: true, maxlength: 60 },
    cor: { type: String, trim: true, maxlength: 40 },
    semester: { type: mongoose.Schema.Types.ObjectId, ref: 'Semester', index: true },
    professor: { type: String, trim: true, maxlength: 140 },
    periodoLetivo: { type: String, trim: true, maxlength: 40 },
    capaUrl: { type: String, trim: true, maxlength: 600 },
    conteudo: { type: String, maxlength: 50000 },
    links: [linkSchema],
    status: { type: String, enum: ['draft', 'published'], default: 'draft', index: true },
    legacyId: { type: String, index: true, sparse: true },
    legacyData: { type: mongoose.Schema.Types.Mixed, select: false },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Subject || mongoose.model('Subject', subjectSchema);
