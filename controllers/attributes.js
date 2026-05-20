const prisma = require("../lib/prisma");
const { ok, created, noContent, notFound, serverError } = require("../utils/response");

// ─── CREATE ATTRIBUTE FOR A CATEGORY ────────────────────────────────────────
exports.createAttribute = async (req, res) => {
  try {
    const { name, type, options } = req.body;
    const { categoryId } = req.params;

    const attribute = await prisma.attributes.create({
      data: {
        name,
        type,
        category_id: categoryId,
        options: options?.length
          ? { create: options.map((v) => ({ value: v })) }
          : undefined,
      },
      include: { options: true },
    });

    return created(res, attribute);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── GET ATTRIBUTES FOR A CATEGORY ──────────────────────────────────────────
exports.getAttributesByCategory = async (req, res) => {
  try {
    const attributes = await prisma.attributes.findMany({
      where: { category_id: req.params.categoryId },
      include: { options: true },
    });
    return ok(res, attributes);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── UPDATE ATTRIBUTE ────────────────────────────────────────────────────────
exports.updateAttribute = async (req, res) => {
  try {
    const { name, type } = req.body;

    const updated = await prisma.attributes.update({
      where: { id: req.params.id },
      data: {
        ...(name !== undefined && { name }),
        ...(type !== undefined && { type }),
      },
      include: { options: true },
    });

    return ok(res, updated);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── DELETE ATTRIBUTE ────────────────────────────────────────────────────────
exports.deleteAttribute = async (req, res) => {
  try {
    await prisma.attributes.delete({ where: { id: req.params.id } });
    return noContent(res);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── ADD OPTION TO ATTRIBUTE ─────────────────────────────────────────────────
exports.addOption = async (req, res) => {
  try {
    const option = await prisma.attributeOptions.create({
      data: { attribute_id: req.params.id, value: req.body.value },
    });
    return created(res, option);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── DELETE OPTION ───────────────────────────────────────────────────────────
exports.deleteOption = async (req, res) => {
  try {
    await prisma.attributeOptions.delete({ where: { id: req.params.optionId } });
    return noContent(res);
  } catch (err) {
    return serverError(res, err);
  }
};