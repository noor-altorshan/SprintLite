const router = require('express').Router();
const passport = require('passport');

// نحمي كل الراوتات بالـ JWT
router.use(passport.authenticate('jwt', { session: false }));

// Placeholder
router.get('/', (req, res) => res.status(501).json({ message: 'Not Implemented yet' }));
router.post('/', (req, res) => res.status(501).json({ message: 'Not Implemented yet' }));

module.exports = router;
