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
    conteudo: { type: String, maxlength: 50000 }, // HTML legado preservado sem conversão para Markdown.
    resumo: { type: String, maxlength: 3000 },
    anotacoes: { type: String, maxlength: 20000 },
    categoria: { type: String, trim: true, maxlength: 60 },
    tags: [{ type: String, trim: true, maxlength: 80 }],
    destaque: { type: Boolean, default: false },
    prova: { type: Boolean, default: false },
    exercicio: { type: Boolean, default: false },
    links: [linkSchema],
    concluida: { type: Boolean, default: false },
    revisarDepois: { type: Boolean, default: false },
    status: { type: String, enum: ['draft', 'published'], default: 'draft', index: true },
    legacyId: { type: String, index: true, sparse: true },
    legacyData: { type: mongoose.Schema.Types.Mixed, select: false },
  },
  { timestamps: true }
);

classSchema.index({ subject: 1, data: 1 });

module.exports = mongoose.models.Class || mongoose.model('Class', classSchema);
