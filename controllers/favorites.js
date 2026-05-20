const prisma  = require("../lib/prisma");
const { paginate } = require("../utils/paginate");
const { ok, created, noContent, error, notFound, serverError } = require("../utils/response");

// ─── TOGGLE FAVORITE ─────────────────────────────────────────────────────────
exports.toggleFavorite = async (req, res) => {
  try {
    const { ad_id } = req.body;
    if (!ad_id) return error(res, "ad_id is required");

    const ad = await prisma.ads.findUnique({ where: { id: ad_id } });
    if (!ad) return notFound(res, "Ad not found");

    const existing = await prisma.adFavorite.findUnique({
      where: { user_id_ad_id: { user_id: req.user.id, ad_id } },
    });

    if (existing) {
      await prisma.adFavorite.delete({ where: { id: existing.id } });
      await prisma.ads.update({ where: { id: ad_id }, data: { favorites_count: { decrement: 1 } } });
      return ok(res, { favorited: false });
    }

    await prisma.adFavorite.create({ data: { user_id: req.user.id, ad_id } });
    await prisma.ads.update({ where: { id: ad_id }, data: { favorites_count: { increment: 1 } } });
    return created(res, { favorited: true });
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── GET MY FAVORITES ────────────────────────────────────────────────────────
exports.myFavorites = async (req, res) => {
  try {
    const { skip, take, meta } = paginate(req.query);

    const where = { user_id: req.user.id };
    const [favorites, total] = await Promise.all([
      prisma.adFavorite.findMany({
        where, skip, take,
        orderBy: { created_at: "desc" },
        include: {
          ad: {
            include: {
              category: { select: { id: true, slug: true, name: true } },
              city:     true,
            },
          },
        },
      }),
      prisma.adFavorite.count({ where }),
    ]);

    return ok(res, { ...meta(total), favorites });
  } catch (err) {
    return serverError(res, err);
  }
};