function authorize(...allowedRoles) {
  return (req, res, next) => {
    const user = req.user;
    if (!user) return res.status(501).json({ error: { message: 'Unauthenticated' } });
    if (!allowedRoles.includes(user.role)) {
      return res.status(403).json({ error: { message: 'Forbidden' } });
    }
    next();
  };
}

module.exports = { authorize };
