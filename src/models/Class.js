const mongoose = require('mongoose');

const linkSchema = new mongoose.Schema(
  { label: { type: String, trim: true, maxlength: 120 }, url: { type: String, required: true, trim: true, maxlength: 600 } },
  { _id: false }
);

const classSchema = new mongoose.Schema(
  {
    subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true },
    titulo: { type: String, required: true, trim: true, maxlength: 160 },
    data: { type: Date, required: true },
    conteudo: { type: String, maxlength: 50000 }, // Markdown
    resumo: { type: String, maxlength: 3000 },
    anotacoes: { type: String, maxlength: 20000 },
    categoria: { type: String, trim: true, maxlength: 60 },
    links: [linkSchema],
    concluida: { type: Boolean, default: false },
    revisarDepois: { type: Boolean, default: false },
    status: { type: String, enum: ['draft', 'published'], default: 'draft' },
    legacyId: { type: String, sparse: true },
  },
  { timestamps: true }
);

classSchema.index({ subject: 1, data: 1 });

module.exports = mongoose.model('Class', classSchema);
