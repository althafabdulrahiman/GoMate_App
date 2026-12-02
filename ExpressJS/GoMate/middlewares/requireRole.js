// Allow the request only if the logged-in user's role is in `roles`.
// Must run after authMiddleware (which sets req.role).
const requireRole = (...roles) => (req, res, next) => {
  if (!req.role || !roles.includes(req.role)) {
    return res
      .status(403)
      .json({ message: "You do not have permission to do this" });
  }
  next();
};

module.exports = requireRole;
