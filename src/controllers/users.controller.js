const Joi = require('joi');
const User = require('../models/user.model');

// ✅ Schema لتحديث البروفايل
const updateSchema = Joi.object({
  name: Joi.string().min(2).max(100).optional(),
  avatarUrl: Joi.string().uri().optional(),
  password: Joi.string().min(6).max(100).optional(),
}).min(1);

// ✅ Schema لتغيير الدور
const roleSchema = Joi.object({
  role: Joi.string().valid('admin','manager','member').required(),
});

// ✏️ تحديث معلومات المستخدم (نفسه أو admin)
async function updateSelfOrAdmin(req, res, next) {
  try {
    const { error, value } = updateSchema.validate(req.body, { abortEarly: false });
    if (error) {
      return res.status(422).json({ error: { message: 'Validation failed', details: error.details } });
    }

    const targetId = req.params.id;
    const isSelf = req.user._id.toString() === targetId;
    const isAdmin = req.user.role === 'admin';
    if (!isSelf && !isAdmin) {
      return res.status(403).json({ error: { message: 'Forbidden' } });
    }

    const user = await User.findById(targetId);
    if (!user) {
      return res.status(404).json({ error: { message: 'User not found' } });
    }

    if (value.name) user.name = value.name;
    if (value.avatarUrl) user.avatarUrl = value.avatarUrl;
    if (value.password) user.password = value.password; // رح ينعمل hash تلقائي
    await user.save();

    // 🔐 رجّع نسخة آمنة بدون passwordHash
    return res.json({ user: user.toSafeJSON() });
  } catch (err) {
    next(err);
  }
}

// ✏️ تغيير الدور (Admin فقط)
async function updateRole(req, res, next) {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: { message: 'Forbidden' } });
    }
    const { error, value } = roleSchema.validate(req.body, { abortEarly: false });
    if (error) {
      return res.status(422).json({ error: { message: 'Validation failed', details: error.details } });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role: value.role },
      { new: true }
    );
    if (!user) {
      return res.status(404).json({ error: { message: 'User not found' } });
    }

    // 🔐 رجّع نسخة آمنة بدون passwordHash
    return res.json({ user: user.toSafeJSON() });
  } catch (err) {
    next(err);
  }
}

module.exports = { updateSelfOrAdmin, updateRole };

