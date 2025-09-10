const passport = require('passport');
const { signAccessToken } = require('../middleware/auth');
const User = require('../models/user.model');

// ✅ Register Handler بعد التعديل
async function registerHandler(req, res, next) {
  try {
    const { name, email, password } = req.body;

    const user = new User({ name, email });
    await user.setPassword(password);

    await user.save();
    res.status(201).json({ user: user.toSafeJSON() });
  } catch (err) {
    next(err);
  }
}

// ✅ Login Handler
async function loginHandler(req, res, next) {
  passport.authenticate('local', { session: false }, (err, user, info) => {
    if (err) return next(err);
    if (!user) return res.status(401).json({ error: { message: info?.message || 'Unauthorized' } });
    const token = signAccessToken(user);
    return res.json({ token, user: user.toSafeJSON() });
  })(req, res, next);
}

// ✅ Me Handler
function meHandler(req, res) {
  return res.json({ user: req.user.toSafeJSON() });
}

module.exports = { registerHandler, loginHandler, meHandler };
