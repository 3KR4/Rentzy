// const express = require("express");
// const router = express.Router();

// const {
//   createCategory,
//   getAllCategories,
//   getCategoryById,
//   updateCategory,
//   deleteCategory,
// } = require("../controllers/categories.js");

// // CREATE
// router.post("/", createCategory);

// // GET ALL
// router.get("/", getAllCategories);

// // GET ONE
// router.get("/:id", getCategoryById);

// // UPDATE
// router.put("/:id", updateCategory);

// // DELETE
// router.delete("/:id", deleteCategory);

// module.exports = router;

const express = require("express");
const router  = express.Router();

const {
  createCategory, getAllCategories,
  getCategoryById, getCategoryBySlug,
  updateCategory, deleteCategory,
} = require("../controllers/categories");

const { authenticate } = require("../middlewares/auth");
const { requireRole }  = require("../middlewares/roles");

// Public
router.get("/",            getAllCategories);
router.get("/slug/:slug",  getCategoryBySlug);
router.get("/:id",         getCategoryById);

// Admin only
router.post("/",     authenticate, requireRole("ADMIN", "SUPERADMIN"), createCategory);
router.put("/:id",   authenticate, requireRole("ADMIN", "SUPERADMIN"), updateCategory);
router.delete("/:id",authenticate, requireRole("ADMIN", "SUPERADMIN"), deleteCategory);

module.exports = router;