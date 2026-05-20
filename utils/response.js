function ok(res, data, statusCode = 200) {
  return res.status(statusCode).json({ success: true, data });
}

function created(res, data) {
  return ok(res, data, 201);
}

function noContent(res) {
  return res.status(204).send();
}

function error(res, message, statusCode = 400) {
  return res.status(statusCode).json({ success: false, message });
}

function notFound(res, message = "Resource not found") {
  return error(res, message, 404);
}

function forbidden(res, message = "Forbidden") {
  return error(res, message, 403);
}

function unauthorized(res, message = "Unauthorized") {
  return error(res, message, 401);
}

function serverError(res, err) {
  console.error(err);
  return error(res, err?.message || "Internal server error", 500);
}

module.exports = { ok, created, noContent, error, notFound, forbidden, unauthorized, serverError };