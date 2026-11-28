const mongoose = require('mongoose');

const TARGETS = ['Subject', 'Class', 'Activity', 'Project', 'Event', 'Article', 'BlogPost'];

const commentSchema = new mongoose.Schema(
  {
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    targetType: { type: String, enum: TARGETS, required: true },
    targetId: { type: mongoose.Schema.Types.ObjectId, required: true },
    texto: { type: String, required: true, trim: true, minlength: 1, maxlength: 2000 },
    hidden: { type: Boolean, default: false },
    editedAt: Date,
  },
  { timestamps: true }
);

commentSchema.index({ targetType: 1, targetId: 1, createdAt: 1 });

module.exports = mongoose.model('Comment', commentSchema);
module.exports.TARGETS = TARGETS;
