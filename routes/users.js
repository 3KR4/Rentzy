const express = require("express");
const router  = express.Router();

const {
  getMe, updateMe, changePassword, uploadAvatar,
  listUsers, getUserById, adminUpdateUser, deleteUser,
} = require("../controllers/users");

const { authenticate }            = require("../middlewares/auth");
const { requireRole }             = require("../middlewares/roles");
const { uploadAvatar: multerAvatar } = require("../config/cloudinary");

// All routes require auth
router.use(authenticate);

// ── Self ──────────────────────────────────────────────────────────────────────
router.get("/me",              getMe);
router.put("/me",              updateMe);
router.put("/me/password",     changePassword);
router.post("/me/avatar",      multerAvatar.single("avatar"), uploadAvatar);

// ── Admin ─────────────────────────────────────────────────────────────────────
router.get("/",       requireRole("ADMIN", "SUPERADMIN"), listUsers);
router.get("/:id",    requireRole("ADMIN", "SUPERADMIN"), getUserById);
router.put("/:id",    requireRole("ADMIN", "SUPERADMIN"), adminUpdateUser);
router.delete("/:id", requireRole("SUPERADMIN"),          deleteUser);

module.exports = router;