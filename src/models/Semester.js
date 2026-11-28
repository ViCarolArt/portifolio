const mongoose = require('mongoose');

const semesterSchema = new mongoose.Schema(
  {
    numero: { type: Number, required: true, unique: true, min: 1, max: 6 },
    titulo: { type: String, trim: true, maxlength: 80 },
    status: { type: String, enum: ['concluido', 'atual', 'planejado'], default: 'planejado' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Semester', semesterSchema);
