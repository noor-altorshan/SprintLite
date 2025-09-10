const User = require('../models/user.model');

async function register({ name, email, password }) {
  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) {
    const err = new Error('Email already in use');
    err.status = 422;
    throw err;
  }
  const user = new User({ name, email });
  user.password = password; // virtual → ينحفظ hash
  await user.save();
  return user;
}

module.exports = { register };
