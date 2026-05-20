const prisma  = require("../lib/prisma");
const { cloudinary } = require("../config/cloudinary");
const { paginate }   = require("../utils/paginate");
const { ok, created, noContent, error, notFound, forbidden, serverError } = require("../utils/response");

const AD_INCLUDE = {
  user:     { select: { id: true, full_name: true } },
  category: { select: { id: true, slug: true, name: true } },
  country:      true,
  governorate:  true,
  city:         true,
  attributes: {
    include: {
      attribute: { select: { id: true, name: true, type: true } },
      option:    { select: { id: true, value: true } },
    },
  },
};

// ─── CREATE AD ───────────────────────────────────────────────────────────────
exports.createAd = async (req, res) => {
  try {
    const user = await prisma.users.findUnique({ where: { id: req.user.id } });

    if (user.active_ads_count >= user.subscription_ads_limit)
      return error(res, "You have reached your active ads limit", 403);

    const {
      title, description, category_id,
      rent_amount, rent_currency, rent_frequency,
      deposit_amount, min_rent_period, min_rent_period_unit,
      available_from, available_to,
      country_id, governorate_id, city_id,
      tags, attributes,
    } = req.body;

    // Image URLs come from multer-cloudinary upload
    const images = req.files?.map((f) => f.path) || [];

    const ad = await prisma.ads.create({
      data: {
        title,
        description,
        category_id,
        user_id:       req.user.id,
        images,
        rent_amount:   rent_amount   ? Number(rent_amount)   : undefined,
        rent_currency: rent_currency || undefined,
        rent_frequency: rent_frequency || undefined,
        deposit_amount: deposit_amount ? Number(deposit_amount) : undefined,
        min_rent_period:      min_rent_period      ? Number(min_rent_period) : undefined,
        min_rent_period_unit: min_rent_period_unit || undefined,
        available_from: available_from ? new Date(available_from) : undefined,
        available_to:   available_to   ? new Date(available_to)   : undefined,
        country_id:     country_id     ? Number(country_id)     : undefined,
        governorate_id: governorate_id ? Number(governorate_id) : undefined,
        city_id:        city_id        ? Number(city_id)        : undefined,
        tags:           Array.isArray(tags) ? tags : [],
        attributes: attributes?.length
          ? {
              create: attributes.map((a) => ({
                attribute_id:  a.attribute_id,
                text_value:    a.text_value    || null,
                number_value:  a.number_value  != null ? Number(a.number_value) : null,
                boolean_value: a.boolean_value != null ? Boolean(a.boolean_value) : null,
                option_id:     a.option_id     || null,
              })),
            }
          : undefined,
      },
      include: AD_INCLUDE,
    });

    // Increment user's active_ads_count
    await prisma.users.update({
      where: { id: req.user.id },
      data:  { active_ads_count: { increment: 1 } },
    });

    return created(res, ad);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── LIST ADS (public, with filters) ────────────────────────────────────────
exports.listAds = async (req, res) => {
  try {
    const { skip, take, meta } = paginate(req.query);
    const {
      category_id, country_id, governorate_id, city_id,
      min_price, max_price, rent_frequency,
      available_from, available_to,
      search, status, user_id,
      sort = "created_at", order = "desc",
    } = req.query;

    // Public only sees ACTIVE ads unless admin
    const isAdmin = ["ADMIN", "SUPERADMIN"].includes(req.user?.user_type);
    const statusFilter = isAdmin && status ? status : "ACTIVE";

    const where = {
      status: statusFilter,
      ...(category_id    && { category_id }),
      ...(country_id     && { country_id:     Number(country_id) }),
      ...(governorate_id && { governorate_id: Number(governorate_id) }),
      ...(city_id        && { city_id:        Number(city_id) }),
      ...(rent_frequency && { rent_frequency }),
      ...(user_id        && { user_id: Number(user_id) }),
      ...(min_price || max_price ? {
        rent_amount: {
          ...(min_price && { gte: Number(min_price) }),
          ...(max_price && { lte: Number(max_price) }),
        },
      } : {}),
      ...(available_from && { available_from: { gte: new Date(available_from) } }),
      ...(available_to   && { available_to:   { lte: new Date(available_to) } }),
      ...(search && {
        OR: [
          { description: { contains: search, mode: "insensitive" } },
          { tags: { hasSome: [search] } },
        ],
      }),
    };

    const allowedSorts = ["created_at", "rent_amount", "views_count", "featured_priority"];
    const orderBy = allowedSorts.includes(sort)
      ? [{ featured_priority: "desc" }, { [sort]: order === "asc" ? "asc" : "desc" }]
      : [{ featured_priority: "desc" }, { created_at: "desc" }];

    const [ads, total] = await Promise.all([
      prisma.ads.findMany({ where, skip, take, include: AD_INCLUDE, orderBy }),
      prisma.ads.count({ where }),
    ]);

    return ok(res, { ...meta(total), ads });
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── GET ONE AD ──────────────────────────────────────────────────────────────
exports.getAdById = async (req, res) => {
  try {
    const ad = await prisma.ads.findUnique({
      where: { id: req.params.id },
      include: AD_INCLUDE,
    });

    if (!ad) return notFound(res, "Ad not found");

    const isOwner = req.user?.id === ad.user_id;
    const isAdmin = ["ADMIN", "SUPERADMIN"].includes(req.user?.user_type);

    if (ad.status !== "ACTIVE" && !isOwner && !isAdmin)
      return notFound(res, "Ad not found");

    // Increment view count (fire and forget)
    prisma.ads.update({
      where: { id: ad.id },
      data:  { views_count: { increment: 1 } },
    }).catch(() => {});

    return ok(res, ad);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── UPDATE AD ───────────────────────────────────────────────────────────────
exports.updateAd = async (req, res) => {
  try {
    const existing = await prisma.ads.findUnique({ where: { id: req.params.id } });
    if (!existing) return notFound(res, "Ad not found");

    const isOwner = req.user.id === existing.user_id;
    const isAdmin = ["ADMIN", "SUPERADMIN"].includes(req.user.user_type);
    if (!isOwner && !isAdmin) return forbidden(res);

    const {
      title, description, category_id,
      rent_amount, rent_currency, rent_frequency,
      deposit_amount, min_rent_period, min_rent_period_unit,
      available_from, available_to,
      country_id, governorate_id, city_id, tags,
    } = req.body;

    const newImages = req.files?.map((f) => f.path) || [];
    const images = newImages.length ? newImages : undefined;

    // Owner edits reset status to PENDING for re-review
    const status = isOwner && !isAdmin ? "PENDING" : undefined;

    const updated = await prisma.ads.update({
      where: { id: req.params.id },
      data: {
        ...(title          !== undefined && { title }),
        ...(description    !== undefined && { description }),
        ...(category_id    !== undefined && { category_id }),
        ...(images                       && { images }),
        ...(rent_amount    != null       && { rent_amount:   Number(rent_amount) }),
        ...(rent_currency  !== undefined && { rent_currency }),
        ...(rent_frequency !== undefined && { rent_frequency }),
        ...(deposit_amount != null       && { deposit_amount: Number(deposit_amount) }),
        ...(min_rent_period != null      && { min_rent_period: Number(min_rent_period) }),
        ...(min_rent_period_unit !== undefined && { min_rent_period_unit }),
        ...(available_from !== undefined && { available_from: new Date(available_from) }),
        ...(available_to   !== undefined && { available_to:   new Date(available_to) }),
        ...(country_id     != null       && { country_id:     Number(country_id) }),
        ...(governorate_id != null       && { governorate_id: Number(governorate_id) }),
        ...(city_id        != null       && { city_id:        Number(city_id) }),
        ...(tags           !== undefined && { tags: Array.isArray(tags) ? tags : [] }),
        ...(status                       && { status }),
      },
      include: AD_INCLUDE,
    });

    return ok(res, updated);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── DELETE AD ───────────────────────────────────────────────────────────────
exports.deleteAd = async (req, res) => {
  try {
    const ad = await prisma.ads.findUnique({ where: { id: req.params.id } });
    if (!ad) return notFound(res, "Ad not found");

    const isOwner = req.user.id === ad.user_id;
    const isAdmin = ["ADMIN", "SUPERADMIN"].includes(req.user.user_type);
    if (!isOwner && !isAdmin) return forbidden(res);

    await prisma.ads.delete({ where: { id: req.params.id } });

    // Decrement active_ads_count if it was active
    if (ad.status === "ACTIVE") {
      await prisma.users.update({
        where: { id: ad.user_id },
        data:  { active_ads_count: { decrement: 1 } },
      });
    }

    return noContent(res);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── ADMIN: MODERATE AD ──────────────────────────────────────────────────────
exports.moderateAd = async (req, res) => {
  try {
    const { status, reject_reason } = req.body;
    if (!["ACTIVE", "REJECTED"].includes(status))
      return error(res, "status must be ACTIVE or REJECTED");

    const existing = await prisma.ads.findUnique({ where: { id: req.params.id } });
    if (!existing) return notFound(res, "Ad not found");

    const ad = await prisma.ads.update({
      where: { id: req.params.id },
      data: {
        status,
        reject_reason: status === "REJECTED" ? (reject_reason || null) : null,
      },
    });

    // Update user's active_ads_count
    if (status === "ACTIVE" && existing.status !== "ACTIVE") {
      await prisma.users.update({
        where: { id: ad.user_id },
        data:  { active_ads_count: { increment: 1 } },
      });
    } else if (status === "REJECTED" && existing.status === "ACTIVE") {
      await prisma.users.update({
        where: { id: ad.user_id },
        data:  { active_ads_count: { decrement: 1 } },
      });
    }

    return ok(res, ad);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── MY ADS ──────────────────────────────────────────────────────────────────
exports.myAds = async (req, res) => {
  try {
    const { skip, take, meta } = paginate(req.query);

    const where = { user_id: req.user.id };
    const [ads, total] = await Promise.all([
      prisma.ads.findMany({ where, skip, take, include: AD_INCLUDE, orderBy: { created_at: "desc" } }),
      prisma.ads.count({ where }),
    ]);

    return ok(res, { ...meta(total), ads });
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── FEATURED ADS ────────────────────────────────────────────────────────────
exports.getFeaturedAds = async (req, res) => {
  try {
    const { take } = paginate(req.query);
    const ads = await prisma.ads.findMany({
      where:   { status: "ACTIVE", featured_priority: { gt: 0 } },
      orderBy: { featured_priority: "desc" },
      take,
      include: AD_INCLUDE,
    });
    return ok(res, ads);
  } catch (err) {
    return serverError(res, err);
  }
};