const mongoose = require('mongoose');

const personalTaskSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    titulo: { type: String, required: true, trim: true, maxlength: 160 },
    descricao: { type: String, maxlength: 3000 },
    data: Date,
    prioridade: { type: String, enum: ['baixa', 'media', 'alta'], default: 'media' },
    categoria: { type: String, trim: true, maxlength: 60 },
    concluido: { type: Boolean, default: false },
    lembrete: Date,
  },
  { timestamps: true }
);

personalTaskSchema.index({ owner: 1, concluido: 1, data: 1 });

module.exports = mongoose.model('PersonalTask', personalTaskSchema);
