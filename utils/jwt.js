const jwt = require("jsonwebtoken");

const ACCESS_SECRET  = process.env.JWT_SECRET;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET + "_refresh";
const ACCESS_EXPIRY  = process.env.JWT_ACCESS_EXPIRY  || "15m";
const REFRESH_EXPIRY = process.env.JWT_REFRESH_EXPIRY || "30d";

function signAccessToken(payload) {
  return jwt.sign(payload, ACCESS_SECRET, { expiresIn: ACCESS_EXPIRY });
}

function signRefreshToken(payload) {
  return jwt.sign(payload, REFRESH_SECRET, { expiresIn: REFRESH_EXPIRY });
}

function verifyAccessToken(token) {
  return jwt.verify(token, ACCESS_SECRET);
}

function verifyRefreshToken(token) {
  return jwt.verify(token, REFRESH_SECRET);
}

// ms until expiry from a decoded JWT payload
function msUntilExpiry(decoded) {
  return decoded.exp * 1000 - Date.now();
}

module.exports = { signAccessToken, signRefreshToken, verifyAccessToken, verifyRefreshToken, msUntilExpiry };