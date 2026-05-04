const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// CREATE
exports.createCategory = async (req, res) => {
  try {
    const { name, slug, parent_id } = req.body;

    const category = await prisma.categories.create({
      data: {
        name,
        slug,
        parent_id: parent_id || null,
      },
    });

    res.status(201).json(category);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL
exports.getAllCategories = async (req, res) => {
  try {
    const categories = await prisma.categories.findMany();

    // map all categories
    const map = {};
    const roots = [];

    categories.forEach((cat) => {
      map[cat.id] = { ...cat, children: [] };
    });

    categories.forEach((cat) => {
      if (cat.parent_id) {
        if (map[cat.parent_id]) {
          map[cat.parent_id].children.push(map[cat.id]);
        }
      } else {
        roots.push(map[cat.id]);
      }
    });

    res.json(roots);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ONE
exports.getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await prisma.categories.findUnique({
      where: { id },
      include: {
        children: true,
        parent: true,
      },
    });

    res.json(category);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, slug, parent_id } = req.body;

    const updated = await prisma.categories.update({
      where: { id },
      data: {
        name,
        slug,
        parent_id,
      },
    });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.categories.delete({
      where: { id },
    });

    res.json({ message: "Category deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};