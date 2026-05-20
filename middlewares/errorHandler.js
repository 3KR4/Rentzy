// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  console.error("[Error]", err);

  // Prisma known errors
  if (err.code === "P2002") {
    const field = err.meta?.target?.[0] || "field";
    return res.status(409).json({ success: false, message: `${field} already exists` });
  }
  if (err.code === "P2025") {
    return res.status(404).json({ success: false, message: "Record not found" });
  }

  const status  = err.status || err.statusCode || 500;
  const message = err.message || "Internal server error";
  res.status(status).json({ success: false, message });
}

module.exports = { errorHandler };