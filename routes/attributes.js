const express = require("express");
const router  = express.Router();

const {
  createAttribute, getAttributesByCategory,
  updateAttribute, deleteAttribute,
  addOption, deleteOption,
} = require("../controllers/attributes");

const { authenticate } = require("../middlewares/auth");
const { requireRole }  = require("../middlewares/roles");

// Public
router.get("/category/:categoryId", getAttributesByCategory);

// Admin only
router.post("/category/:categoryId",          authenticate, requireRole("ADMIN", "SUPERADMIN"), createAttribute);
router.put("/:id",                            authenticate, requireRole("ADMIN", "SUPERADMIN"), updateAttribute);
router.delete("/:id",                         authenticate, requireRole("ADMIN", "SUPERADMIN"), deleteAttribute);
router.post("/:id/options",                   authenticate, requireRole("ADMIN", "SUPERADMIN"), addOption);
router.delete("/:id/options/:optionId",       authenticate, requireRole("ADMIN", "SUPERADMIN"), deleteOption);

module.exports = router;