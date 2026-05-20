const express = require("express");
const router  = express.Router();

const {
  createAd, listAds, getAdById, updateAd, deleteAd,
  moderateAd, myAds, getFeaturedAds,
} = require("../controllers/ads");

const { authenticate }              = require("../middlewares/auth");
const { requireRole }               = require("../middlewares/roles");
const { uploadAdImages }            = require("../config/cloudinary");

// Optional auth middleware — attaches user if token present, doesn't fail without it
const optionalAuth = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) return next();
  const { verifyAccessToken } = require("../utils/jwt");
  try {
    req.user = verifyAccessToken(header.split(" ")[1]);
  } catch { /* ignore */ }
  next();
};

// Public / optional-auth
router.get("/featured",      getFeaturedAds);
router.get("/",              optionalAuth, listAds);
router.get("/:id",           optionalAuth, getAdById);

// Authenticated
router.get("/me/ads",        authenticate, myAds);
router.post("/",             authenticate, uploadAdImages.array("images", 10), createAd);
router.put("/:id",           authenticate, uploadAdImages.array("images", 10), updateAd);
router.delete("/:id",        authenticate, deleteAd);

// Admin
router.patch("/:id/moderate", authenticate, requireRole("ADMIN", "SUPERADMIN"), moderateAd);

module.exports = router;