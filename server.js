// require("dotenv").config();

// const express = require("express");
// const app = express();

// const categoryRoutes = require("./routes/categories.js");

// console.log("🚀 SERVER STARTING...");
// console.log("PORT:", process.env.PORT);
// console.log("DB:", process.env.DATABASE_URL ? "OK" : "MISSING");
// console.log("JWT:", process.env.JWT_SECRET ? "OK" : "MISSING");

// app.use(express.json());

// // Routes
// app.use("/categories", categoryRoutes);

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

require("dotenv").config();

const express      = require("express");
const helmet       = require("helmet");
const cors         = require("cors");
const cookieParser = require("cookie-parser");
const rateLimit    = require("express-rate-limit");

const { errorHandler }  = require("./middlewares/errorHandler");
const { startCronJobs } = require("./cron");

// Routes
const authRoutes      = require("./routes/auth");
const userRoutes      = require("./routes/users");
const categoryRoutes  = require("./routes/categories");
const attributeRoutes = require("./routes/attributes");
const adRoutes        = require("./routes/ads");
const bookingRoutes   = require("./routes/bookings");
const favoriteRoutes  = require("./routes/favorites");
const locationRoutes  = require("./routes/locations");

const app = express();

// ── Security ──────────────────────────────────────────────────────────────────
app.use(helmet());
app.use(cors({
  origin:      process.env.ALLOWED_ORIGINS?.split(",") || "*",
  credentials: true,
}));

// ── Global rate limit ─────────────────────────────────────────────────────────
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max:      500,
  standardHeaders: true,
  legacyHeaders:   false,
}));

// ── Body parsers ──────────────────────────────────────────────────────────────
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ── Health check ──────────────────────────────────────────────────────────────
app.get("/health", (req, res) => res.json({ status: "ok", ts: new Date().toISOString() }));

// ── API Routes ────────────────────────────────────────────────────────────────
app.use("/api/auth",        authRoutes);
app.use("/api/users",       userRoutes);
app.use("/api/categories",  categoryRoutes);
app.use("/api/attributes",  attributeRoutes);
app.use("/api/ads",         adRoutes);
app.use("/api/bookings",    bookingRoutes);
app.use("/api/favorites",   favoriteRoutes);
app.use("/api/locations",   locationRoutes);

// ── 404 ───────────────────────────────────────────────────────────────────────
app.use((req, res) => res.status(404).json({ success: false, message: "Route not found" }));

// ── Error handler ─────────────────────────────────────────────────────────────
app.use(errorHandler);

// ── Start ─────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`\n🚀 Rentzy API running on port ${PORT}`);
  console.log(`   ENV:        ${process.env.NODE_ENV || "development"}`);
  console.log(`   DB:         ${process.env.DATABASE_URL ? "✅" : "❌ MISSING"}`);
  console.log(`   JWT:        ${process.env.JWT_SECRET  ? "✅" : "❌ MISSING"}`);
  console.log(`   Redis:      ${process.env.REDIS_URL   ? "✅" : "⚠️  using default localhost"}`);
  console.log(`   Cloudinary: ${process.env.CLOUDINARY_CLOUD_NAME ? "✅" : "❌ MISSING"}\n`);

  startCronJobs();
});

module.exports = app;