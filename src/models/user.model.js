const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, index: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['admin','manager','member'], default: 'member', index: true },
  avatarUrl: { type: String },
}, { timestamps: true });

// virtual عشان نقدر نخزن الباسورد عادي ونحوّله hash
UserSchema.virtual('password')
  .set(function(password) { this._password = password; })
  .get(function() { return this._password; });

// ميثود جديدة لتشفير الباسورد
UserSchema.methods.setPassword = async function(password) {
  const salt = await bcrypt.genSalt(10);
  this.passwordHash = await bcrypt.hash(password, salt);
};

// للمقارنة وقت تسجيل الدخول
UserSchema.methods.comparePassword = function(candidate) {
  return bcrypt.compare(candidate, this.passwordHash);
};

// نخلي الريسبونس آمن (بدون الباسورد)
UserSchema.methods.toSafeJSON = function() {
  return {
    _id: this._id,
    name: this.name,
    email: this.email,
    role: this.role,
    avatarUrl: this.avatarUrl,
    createdAt: this.createdAt,
  };
};

module.exports = mongoose.model('User', UserSchema);
