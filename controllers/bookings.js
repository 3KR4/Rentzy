const prisma  = require("../lib/prisma");
const { paginate } = require("../utils/paginate");
const { ok, created, error, notFound, forbidden, serverError } = require("../utils/response");

// ─── CREATE BOOKING ──────────────────────────────────────────────────────────
exports.createBooking = async (req, res) => {
  try {
    const { ad_id, start_date, end_date } = req.body;
    if (!ad_id || !start_date || !end_date)
      return error(res, "ad_id, start_date and end_date are required");

    const ad = await prisma.ads.findUnique({ where: { id: ad_id } });
    if (!ad || ad.status !== "ACTIVE") return notFound(res, "Ad not found or inactive");
    if (ad.user_id === req.user.id) return error(res, "You cannot book your own ad", 400);

    const start = new Date(start_date);
    const end   = new Date(end_date);
    if (end <= start) return error(res, "end_date must be after start_date");

    // Check for overlapping confirmed/pending bookings
    const conflict = await prisma.booking.findFirst({
      where: {
        ad_id,
        status: { in: ["PENDING", "CONFIRMED"] },
        AND: [
          { start_date: { lt: end } },
          { end_date:   { gt: start } },
        ],
      },
    });
    if (conflict) return error(res, "This ad is already booked for the selected dates", 409);

    // Calculate total price
    const days        = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const total_price = ad.rent_amount ? Number(ad.rent_amount) * days : 0;

    const booking = await prisma.booking.create({
      data: {
        ad_id,
        user_id:     req.user.id,
        owner_id:    ad.user_id,
        start_date:  start,
        end_date:    end,
        total_price,
      },
      include: {
        ad:    { select: { id: true, title: true, rent_amount: true, rent_currency: true } },
        user:  { select: { id: true, full_name: true, email: true } },
        owner: { select: { id: true, full_name: true, email: true } },
      },
    });

    return created(res, booking);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── MY BOOKINGS (as renter) ─────────────────────────────────────────────────
exports.myBookings = async (req, res) => {
  try {
    const { skip, take, meta } = paginate(req.query);
    const { status } = req.query;

    const where = {
      user_id: req.user.id,
      ...(status && { status }),
    };

    const [bookings, total] = await Promise.all([
      prisma.booking.findMany({
        where,
        skip, take,
        orderBy: { created_at: "desc" },
        include: {
          ad:    { select: { id: true, title: true, images: true } },
          owner: { select: { id: true, full_name: true } },
        },
      }),
      prisma.booking.count({ where }),
    ]);

    return ok(res, { ...meta(total), bookings });
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── MY RECEIVED BOOKINGS (as owner) ─────────────────────────────────────────
exports.receivedBookings = async (req, res) => {
  try {
    const { skip, take, meta } = paginate(req.query);
    const { status } = req.query;

    const where = {
      owner_id: req.user.id,
      ...(status && { status }),
    };

    const [bookings, total] = await Promise.all([
      prisma.booking.findMany({
        where,
        skip, take,
        orderBy: { created_at: "desc" },
        include: {
          ad:   { select: { id: true, title: true, images: true } },
          user: { select: { id: true, full_name: true, phone: true } },
        },
      }),
      prisma.booking.count({ where }),
    ]);

    return ok(res, { ...meta(total), bookings });
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── GET BOOKING BY ID ───────────────────────────────────────────────────────
exports.getBookingById = async (req, res) => {
  try {
    const booking = await prisma.booking.findUnique({
      where: { id: req.params.id },
      include: {
        ad:    true,
        user:  { select: { id: true, full_name: true, email: true, phone: true } },
        owner: { select: { id: true, full_name: true, email: true, phone: true } },
      },
    });

    if (!booking) return notFound(res, "Booking not found");

    const isParty = req.user.id === booking.user_id || req.user.id === booking.owner_id;
    const isAdmin = ["ADMIN", "SUPERADMIN"].includes(req.user.user_type);
    if (!isParty && !isAdmin) return forbidden(res);

    return ok(res, booking);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── UPDATE BOOKING STATUS ───────────────────────────────────────────────────
exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await prisma.booking.findUnique({ where: { id: req.params.id } });
    if (!booking) return notFound(res, "Booking not found");

    const isOwner  = req.user.id === booking.owner_id;
    const isRenter = req.user.id === booking.user_id;
    const isAdmin  = ["ADMIN", "SUPERADMIN"].includes(req.user.user_type);

    // Owner can confirm or reject; renter can cancel; admin can do all
    const ownerAllowed  = ["CONFIRMED", "CANCELLED"].includes(status);
    const renterAllowed = status === "CANCELLED";

    if (isAdmin) {
      // Admin can set any status
    } else if (isOwner && ownerAllowed) {
      // OK
    } else if (isRenter && renterAllowed) {
      // OK
    } else {
      return forbidden(res, "You are not allowed to set this status");
    }

    const updated = await prisma.booking.update({
      where: { id: req.params.id },
      data:  { status },
    });

    return ok(res, updated);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── ADMIN: LIST ALL BOOKINGS ────────────────────────────────────────────────
exports.listAllBookings = async (req, res) => {
  try {
    const { skip, take, meta } = paginate(req.query);
    const { status } = req.query;

    const where = { ...(status && { status }) };
    const [bookings, total] = await Promise.all([
      prisma.booking.findMany({
        where, skip, take,
        orderBy: { created_at: "desc" },
        include: {
          ad:    { select: { id: true, title: true } },
          user:  { select: { id: true, full_name: true } },
          owner: { select: { id: true, full_name: true } },
        },
      }),
      prisma.booking.count({ where }),
    ]);

    return ok(res, { ...meta(total), bookings });
  } catch (err) {
    return serverError(res, err);
  }
};