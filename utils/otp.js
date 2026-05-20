const crypto = require("crypto");

/** Returns a 6-digit numeric OTP string */
function generateOtp() {
  return String(crypto.randomInt(100000, 999999));
}

module.exports = { generateOtp };