const mongoose = require('mongoose');
const { Schema } = mongoose;

const CommentSchema = new Schema({
  issue: { type: Schema.Types.ObjectId, ref: 'Issue', required: true, index: true },
  author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  body: { type: String, required: true },
}, { timestamps: true });

CommentSchema.index({ issue: 1, createdAt: -1 });

module.exports = mongoose.model('Comment', CommentSchema);
