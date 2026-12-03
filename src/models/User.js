
const mongoose = require('mongoose');

const ROLES = ['ADMIN', 'STUDENT', 'TEACHER'];

const userSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 120,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 160,
    },

    passwordHash: {
      type: String,
      required: true,
      select: false,
    },

    role: {
      type: String,
      enum: ROLES,
      default: 'STUDENT',
      index: true,
    },

    // pending = aguardando aprovação
    // active = aprovado
    // blocked = recusado ou bloqueado
    status: {
      type: String,
      enum: ['active', 'pending', 'blocked'],
      default: 'active',
    },

    teacher: {
      instituicao: {
        type: String,
        trim: true,
        maxlength: 160,
      },

      areaAtuacao: {
        type: String,
        trim: true,
        maxlength: 160,
      },

      disciplina: {
        type: String,
        trim: true,
        maxlength: 160,
      },
    },

    avatarUrl: {
      type: String,
      trim: true,
      maxlength: 500,
    },

    preferences: {
      theme: {
        type: String,
        enum: ['light', 'dark'],
      },
    },

    lastLoginAt: Date,
  },
  {
    timestamps: true,
  }
);

userSchema.set('toJSON', {
  transform: (_doc, ret) => {
    delete ret.passwordHash;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model('User', userSchema);
module.exports.ROLES = ROLES;
