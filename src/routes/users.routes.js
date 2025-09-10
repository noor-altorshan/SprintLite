const router = require('express').Router();
const passport = require('passport');
const { updateSelfOrAdmin, updateRole } = require('../controllers/users.controller');

// تحديث بيانات المستخدم نفسه (أو أي يوزر إذا كان admin)
router.patch('/:id', passport.authenticate('jwt', { session: false }), updateSelfOrAdmin);

// تحديث الدور (فقط admin)
router.patch('/:id/role', passport.authenticate('jwt', { session: false }), updateRole);

module.exports = router;
