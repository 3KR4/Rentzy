const { verifyAccessToken } = require("../utils/jwt");
const { getRedis }          = require("../lib/redis");
const { unauthorized }      = require("../utils/response");

async function authenticate(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return unauthorized(res, "No token provided");
  }

  const token = header.split(" ")[1];

  try {
    // Check blacklist (logout tokens)
    const redis = await getRedis();
    const blacklisted = await redis.get(`bl:${token}`);
    if (blacklisted) return unauthorized(res, "Token has been revoked");

    const decoded = verifyAccessToken(token);
    req.user  = decoded;
    req.token = token;
    next();
  } catch (err) {
    return unauthorized(res, "Invalid or expired token");
  }
}

module.exports = { authenticate };