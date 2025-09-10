const mongoose = require('mongoose');
const { Schema } = mongoose;

const SprintSchema = new Schema({
  project: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  name: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  goal: { type: String },
  status: { type: String, enum: ['planned','active','completed'], default: 'planned' },
}, { timestamps: true });

module.exports = mongoose.model('Sprint', SprintSchema);
