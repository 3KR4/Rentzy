const express = require("express");
const router  = express.Router();
const rateLimit = require("express-rate-limit");

const {
  register, verifyOtp, resendOtp, login,
  refresh, logout,
  forgotPassword, resetPassword,
} = require("../controllers/auth");

const { authenticate } = require("../middlewares/auth");

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { success: false, message: "Too many requests, please try again later." },
});

const otpLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  message: { success: false, message: "Too many OTP requests." },
});

router.post("/register",        authLimiter, register);
router.post("/verify-otp",      otpLimiter,  verifyOtp);
router.post("/resend-otp",      otpLimiter,  resendOtp);
router.post("/login",           authLimiter, login);
router.post("/refresh",         refresh);
router.post("/logout",          authenticate, logout);
router.post("/forgot-password", authLimiter, forgotPassword);
router.post("/reset-password",  authLimiter, resetPassword);

module.exports = router;