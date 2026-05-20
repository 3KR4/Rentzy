const bcrypt     = require("bcrypt");
const prisma     = require("../lib/prisma");
const { getRedis }                             = require("../lib/redis");
const { signAccessToken, signRefreshToken,
        verifyRefreshToken, msUntilExpiry }    = require("../utils/jwt");
const { generateOtp }                          = require("../utils/otp");
const { sendOtpEmail, sendPasswordResetEmail } = require("../config/mailer");
const { ok, created, error, unauthorized, serverError } = require("../utils/response");

const SALT_ROUNDS   = 12;
const OTP_TTL_MS    = 10 * 60 * 1000;   // 10 min
const RESET_TTL_MS  = 15 * 60 * 1000;   // 15 min

// ─── REGISTER ────────────────────────────────────────────────────────────────
exports.register = async (req, res) => {
  try {
    const { full_name, email, phone, password } = req.body;

    if (!full_name || !email || !phone || !password)
      return error(res, "full_name, email, phone and password are required");

    const exists = await prisma.users.findFirst({
      where: { OR: [{ email }, { phone }] },
    });
    if (exists) return error(res, "Email or phone already in use", 409);

    const hashed = await bcrypt.hash(password, SALT_ROUNDS);
    const otp    = generateOtp();

    const user = await prisma.users.create({
      data: {
        full_name,
        email,
        phone,
        password: hashed,
        verification_code:   otp,
        verification_expiry: new Date(Date.now() + OTP_TTL_MS),
        last_otp_sent_at:    new Date(),
      },
    });

    await sendOtpEmail(email, otp);

    return created(res, {
      message: "Registered successfully. Check your email for the verification code.",
      userId: user.id,
    });
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── VERIFY OTP ──────────────────────────────────────────────────────────────
exports.verifyOtp = async (req, res) => {
  try {
    const { userId, code } = req.body;
    if (!userId || !code) return error(res, "userId and code are required");

    const user = await prisma.users.findUnique({ where: { id: Number(userId) } });
    if (!user) return error(res, "User not found", 404);

    if (!user.verification_code || user.verification_code !== code)
      return error(res, "Invalid verification code");

    if (new Date() > user.verification_expiry)
      return error(res, "Verification code has expired");

    await prisma.users.update({
      where: { id: user.id },
      data: {
        verification_code:   null,
        verification_expiry: null,
      },
    });

    return ok(res, { message: "Email verified successfully" });
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── RESEND OTP ───────────────────────────────────────────────────────────────
exports.resendOtp = async (req, res) => {
  try {
    const { userId } = req.body;
    if (!userId) return error(res, "userId is required");

    const user = await prisma.users.findUnique({ where: { id: Number(userId) } });
    if (!user) return error(res, "User not found", 404);

    // Rate-limit: 1 per minute
    if (user.last_otp_sent_at && Date.now() - user.last_otp_sent_at.getTime() < 60_000)
      return error(res, "Please wait before requesting a new code", 429);

    const otp = generateOtp();
    await prisma.users.update({
      where: { id: user.id },
      data: {
        verification_code:   otp,
        verification_expiry: new Date(Date.now() + OTP_TTL_MS),
        last_otp_sent_at:    new Date(),
      },
    });

    await sendOtpEmail(user.email, otp);
    return ok(res, { message: "Verification code resent" });
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── LOGIN ───────────────────────────────────────────────────────────────────
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return error(res, "email and password are required");

    const user = await prisma.users.findUnique({ where: { email } });
    if (!user) return unauthorized(res, "Invalid credentials");

    const match = await bcrypt.compare(password, user.password);
    if (!match) return unauthorized(res, "Invalid credentials");

    if (user.verification_code) {
      return error(res, "Please verify your email before logging in", 403);
    }

    const payload = { id: user.id, email: user.email, user_type: user.user_type };
    const accessToken  = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);

    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    await prisma.refreshToken.create({ data: { token: refreshToken, userId: user.id, expiresAt } });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure:   process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge:   30 * 24 * 60 * 60 * 1000,
    });

    const { password: _pw, verification_code, reset_password_code, ...safeUser } = user;

    return ok(res, { accessToken, user: safeUser });
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── REFRESH TOKEN ───────────────────────────────────────────────────────────
exports.refresh = async (req, res) => {
  try {
    const token = req.cookies?.refreshToken || req.body?.refreshToken;
    if (!token) return unauthorized(res, "No refresh token");

    const record = await prisma.refreshToken.findUnique({ where: { token } });
    if (!record || record.expiresAt < new Date()) {
      return unauthorized(res, "Refresh token invalid or expired");
    }

    let decoded;
    try { decoded = verifyRefreshToken(token); }
    catch { return unauthorized(res, "Refresh token invalid"); }

    const user = await prisma.users.findUnique({ where: { id: decoded.id } });
    if (!user) return unauthorized(res);

    // Rotate
    await prisma.refreshToken.delete({ where: { token } });

    const payload      = { id: user.id, email: user.email, user_type: user.user_type };
    const newAccess    = signAccessToken(payload);
    const newRefresh   = signRefreshToken(payload);
    const expiresAt    = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    await prisma.refreshToken.create({ data: { token: newRefresh, userId: user.id, expiresAt } });

    res.cookie("refreshToken", newRefresh, {
      httpOnly: true,
      secure:   process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge:   30 * 24 * 60 * 60 * 1000,
    });

    return ok(res, { accessToken: newAccess });
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── LOGOUT ──────────────────────────────────────────────────────────────────
exports.logout = async (req, res) => {
  try {
    // Blacklist access token in Redis for its remaining TTL
    const redis = await getRedis();
    const remaining = msUntilExpiry(req.user);
    if (remaining > 0) {
      await redis.set(`bl:${req.token}`, "1", { PX: remaining });
    }

    // Delete refresh token from DB
    const refreshToken = req.cookies?.refreshToken || req.body?.refreshToken;
    if (refreshToken) {
      await prisma.refreshToken.deleteMany({ where: { token: refreshToken } }).catch(() => {});
    }

    res.clearCookie("refreshToken");
    return ok(res, { message: "Logged out successfully" });
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── FORGOT PASSWORD ─────────────────────────────────────────────────────────
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return error(res, "email is required");

    const user = await prisma.users.findUnique({ where: { email } });
    // Always return 200 to avoid email enumeration
    if (!user) return ok(res, { message: "If that email exists, a reset code was sent." });

    const otp = generateOtp();
    await prisma.users.update({
      where: { id: user.id },
      data: {
        reset_password_code:   otp,
        reset_password_expiry: new Date(Date.now() + RESET_TTL_MS),
      },
    });

    await sendPasswordResetEmail(email, otp);
    return ok(res, { message: "If that email exists, a reset code was sent." });
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── RESET PASSWORD ──────────────────────────────────────────────────────────
exports.resetPassword = async (req, res) => {
  try {
    const { email, code, newPassword } = req.body;
    if (!email || !code || !newPassword)
      return error(res, "email, code and newPassword are required");

    const user = await prisma.users.findUnique({ where: { email } });
    if (!user || user.reset_password_code !== code)
      return error(res, "Invalid or expired reset code");

    if (new Date() > user.reset_password_expiry)
      return error(res, "Reset code has expired");

    const hashed = await bcrypt.hash(newPassword, SALT_ROUNDS);
    await prisma.users.update({
      where: { id: user.id },
      data: {
        password:              hashed,
        reset_password_code:   null,
        reset_password_expiry: null,
      },
    });

    // Revoke all refresh tokens for this user
    await prisma.refreshToken.deleteMany({ where: { userId: user.id } });

    return ok(res, { message: "Password reset successfully" });
  } catch (err) {
    return serverError(res, err);
  }
};v