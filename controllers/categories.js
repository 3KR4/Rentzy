const prisma = require("../lib/prisma");
const { ok, created, noContent, notFound, serverError } = require("../utils/response");

// ─── CREATE ──────────────────────────────────────────────────────────────────
exports.createCategory = async (req, res) => {
  try {
    const { name, slug, parent_id } = req.body;

    const category = await prisma.categories.create({
      data: { name, slug, parent_id: parent_id || null },
    });

    return created(res, category);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── GET ALL (tree) ──────────────────────────────────────────────────────────
exports.getAllCategories = async (req, res) => {
  try {
    const categories = await prisma.categories.findMany({
      orderBy: { slug: "asc" },
    });

    const map   = {};
    const roots = [];

    categories.forEach((cat) => { map[cat.id] = { ...cat, children: [] }; });
    categories.forEach((cat) => {
      if (cat.parent_id && map[cat.parent_id]) {
        map[cat.parent_id].children.push(map[cat.id]);
      } else if (!cat.parent_id) {
        roots.push(map[cat.id]);
      }
    });

    return ok(res, roots);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── GET ONE ─────────────────────────────────────────────────────────────────
exports.getCategoryById = async (req, res) => {
  try {
    const category = await prisma.categories.findUnique({
      where: { id: req.params.id },
      include: {
        parent:   true,
        children: { orderBy: { slug: "asc" } },
        attributes: {
          include: { options: true },
          orderBy: { name: "asc" },
        },
      },
    });

    if (!category) return notFound(res, "Category not found");
    return ok(res, category);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── GET BY SLUG ─────────────────────────────────────────────────────────────
exports.getCategoryBySlug = async (req, res) => {
  try {
    const category = await prisma.categories.findUnique({
      where: { slug: req.params.slug },
      include: {
        parent:   true,
        children: { orderBy: { slug: "asc" } },
        attributes: { include: { options: true } },
      },
    });

    if (!category) return notFound(res, "Category not found");
    return ok(res, category);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── UPDATE ──────────────────────────────────────────────────────────────────
exports.updateCategory = async (req, res) => {
  try {
    const { name, slug, parent_id } = req.body;

    const updated = await prisma.categories.update({
      where: { id: req.params.id },
      data: {
        ...(name      !== undefined && { name }),
        ...(slug      !== undefined && { slug }),
        ...(parent_id !== undefined && { parent_id: parent_id || null }),
      },
    });

    return ok(res, updated);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── DELETE ──────────────────────────────────────────────────────────────────
exports.deleteCategory = async (req, res) => {
  try {
    await prisma.categories.delete({ where: { id: req.params.id } });
    return noContent(res);
  } catch (err) {
    return serverError(res, err);
  }
};