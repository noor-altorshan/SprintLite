const router = require('express').Router();
const passport = require('passport');

router.use(passport.authenticate('jwt', { session: false }));

router.get('/', (req, res) => res.status(501).json({ message: 'Not Implemented' }));
router.post('/', (req, res) => res.status(501).json({ message: 'Not Implemented' }));

module.exports = router;   // ✅
