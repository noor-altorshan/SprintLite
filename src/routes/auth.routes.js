const router = require('express').Router();
const passport = require('passport');
const { registerHandler, loginHandler, meHandler } = require('../controllers/auth.controller');

router.post('/register', registerHandler);
router.post('/login', loginHandler);
router.get('/me', passport.authenticate('jwt', { session: false }), meHandler);

module.exports = router;
