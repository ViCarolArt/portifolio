const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true, trim: true, maxlength: 200 },
    data: { type: Date }, // alguns registros antigos não informam data; manter vazio é intencional.
    resumo: { type: String, maxlength: 10000 },
    avaliacao: { type: String, maxlength: 10000 },
    link: { type: String, trim: true, maxlength: 2000 },
    imagem: { type: String, maxlength: 5000000 }, // preserva data:image/...;base64,... integralmente.
    documento: { type: String, maxlength: 5000000 },
    documentoNome: { type: String, maxlength: 500 },
    status: { type: String, enum: ['draft', 'published'], default: 'draft', index: true },
    legacyId: { type: String, index: true, sparse: true },
  },
  { timestamps: true }
);

eventSchema.index({ data: -1, createdAt: -1 });
module.exports = mongoose.models.Event || mongoose.model('Event', eventSchema);
