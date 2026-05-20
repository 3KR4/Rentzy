const { forbidden } = require("../utils/response");

/**
 * requireRole("ADMIN") or requireRole("ADMIN", "SUPERADMIN")
 */
function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) return forbidden(res);
    if (!roles.includes(req.user.user_type)) {
      return forbidden(res, "Insufficient permissions");
    }
    next();
  };
}

/**
 * Require the request user to be the resource owner OR an admin.
 * ownerIdFn(req) should return the owner's numeric user id.
 */
function requireOwnerOrAdmin(ownerIdFn) {
  return (req, res, next) => {
    if (!req.user) return forbidden(res);
    const ownerId = ownerIdFn(req);
    const isOwner = req.user.id === ownerId;
    const isAdmin = ["ADMIN", "SUPERADMIN"].includes(req.user.user_type);
    if (!isOwner && !isAdmin) return forbidden(res, "Access denied");
    next();
  };
}

module.exports = { requireRole, requireOwnerOrAdmin };