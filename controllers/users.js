const bcrypt   = require("bcrypt");
const prisma   = require("../lib/prisma");
const { cloudinary } = require("../config/cloudinary");
const { paginate }   = require("../utils/paginate");
const { ok, created, noContent, error, notFound, forbidden, serverError } = require("../utils/response");

const SAFE_SELECT = {
  id: true, full_name: true, email: true, phone: true,
  birth_date: true, gender: true, language: true, theme: true,
  user_type: true, subscription_ads_limit: true, active_ads_count: true,
  country_id: true, governorate_id: true, city_id: true,
  created_at: true,
};

// ─── GET OWN PROFILE ────────────────────────────────────────────────────────
exports.getMe = async (req, res) => {
  try {
    const user = await prisma.users.findUnique({
      where: { id: req.user.id },
      select: SAFE_SELECT,
    });
    if (!user) return notFound(res, "User not found");
    return ok(res, user);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── UPDATE OWN PROFILE ──────────────────────────────────────────────────────
exports.updateMe = async (req, res) => {
  try {
    const { full_name, phone, birth_date, gender, language, theme, country_id, governorate_id, city_id } = req.body;

    const user = await prisma.users.update({
      where: { id: req.user.id },
      data: {
        ...(full_name    && { full_name }),
        ...(phone        && { phone }),
        ...(birth_date   && { birth_date: new Date(birth_date) }),
        ...(gender       && { gender }),
        ...(language     && { language }),
        ...(theme        && { theme }),
        ...(country_id     !== undefined && { country_id:     Number(country_id) }),
        ...(governorate_id !== undefined && { governorate_id: Number(governorate_id) }),
        ...(city_id        !== undefined && { city_id:        Number(city_id) }),
      },
      select: SAFE_SELECT,
    });

    return ok(res, user);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── CHANGE PASSWORD ─────────────────────────────────────────────────────────
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword)
      return error(res, "currentPassword and newPassword are required");

    const user = await prisma.users.findUnique({ where: { id: req.user.id } });
    const match = await bcrypt.compare(currentPassword, user.password);
    if (!match) return error(res, "Current password is incorrect", 403);

    const hashed = await bcrypt.hash(newPassword, 12);
    await prisma.users.update({ where: { id: user.id }, data: { password: hashed } });

    return ok(res, { message: "Password changed successfully" });
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── UPLOAD AVATAR ───────────────────────────────────────────────────────────
exports.uploadAvatar = async (req, res) => {
  try {
    if (!req.file) return error(res, "No file uploaded");

    // req.file.path is the Cloudinary URL when using CloudinaryStorage
    const user = await prisma.users.update({
      where: { id: req.user.id },
      data:  { avatar_url: req.file.path },
      select: SAFE_SELECT,
    });

    return ok(res, user);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── ADMIN: LIST USERS ───────────────────────────────────────────────────────
exports.listUsers = async (req, res) => {
  try {
    const { skip, take, meta } = paginate(req.query);
    const { search, user_type } = req.query;

    const where = {
      ...(search    && { OR: [
        { full_name: { contains: search, mode: "insensitive" } },
        { email:     { contains: search, mode: "insensitive" } },
        { phone:     { contains: search, mode: "insensitive" } },
      ]}),
      ...(user_type && { user_type }),
    };

    const [users, total] = await Promise.all([
      prisma.users.findMany({ where, skip, take, select: SAFE_SELECT, orderBy: { created_at: "desc" } }),
      prisma.users.count({ where }),
    ]);

    return ok(res, { ...meta(total), users });
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── ADMIN: GET USER BY ID ───────────────────────────────────────────────────
exports.getUserById = async (req, res) => {
  try {
    const user = await prisma.users.findUnique({
      where: { id: Number(req.params.id) },
      select: SAFE_SELECT,
    });
    if (!user) return notFound(res, "User not found");
    return ok(res, user);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── ADMIN: UPDATE USER ──────────────────────────────────────────────────────
exports.adminUpdateUser = async (req, res) => {
  try {
    const { user_type, subscription_ads_limit, permissions } = req.body;

    const updated = await prisma.users.update({
      where: { id: Number(req.params.id) },
      data: {
        ...(user_type               && { user_type }),
        ...(subscription_ads_limit  !== undefined && { subscription_ads_limit: Number(subscription_ads_limit) }),
        ...(permissions             !== undefined && { permissions }),
      },
      select: SAFE_SELECT,
    });

    return ok(res, updated);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── ADMIN: DELETE USER ──────────────────────────────────────────────────────
exports.deleteUser = async (req, res) => {
  try {
    await prisma.users.delete({ where: { id: Number(req.params.id) } });
    return noContent(res);
  } catch (err) {
    return serverError(res, err);
  }
};