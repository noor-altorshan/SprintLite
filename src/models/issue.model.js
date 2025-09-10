const mongoose = require('mongoose');
const { Schema } = mongoose;

const IssueSchema = new Schema({
  project: { type: Schema.Types.ObjectId, ref: 'Project', required: true, index: true },
  sprint: { type: Schema.Types.ObjectId, ref: 'Sprint' },
  type: { type: String, enum: ['task','bug'], required: true },
  title: { type: String, required: true, trim: true },
  description: { type: String },
  assignee: { type: Schema.Types.ObjectId, ref: 'User' },
  reporter: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  priority: { type: String, enum: ['low','medium','high'], default: 'medium' },
  status: { type: String, enum: ['todo','in_progress','done'], default: 'todo' },
  points: { type: Number },
}, { timestamps: true });

// Indexes for performance
IssueSchema.index({ project: 1, status: 1, assignee: 1 });

module.exports = mongoose.model('Issue', IssueSchema);
