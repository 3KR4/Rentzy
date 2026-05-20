const { createClient } = require("redis");

let _client = null;

async function getRedis() {
  if (_client && _client.isOpen) return _client;

  _client = createClient({ url: process.env.REDIS_URL || "redis://localhost:6379" });
  _client.on("error", (err) => console.error("[Redis]", err.message));
  await _client.connect();
  console.log("[Redis] connected");
  return _client;
}

module.exports = { getRedis };