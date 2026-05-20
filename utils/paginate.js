/**
 * Extracts page/limit from query and returns prisma skip/take + meta builder.
 * Usage:
 *   const { skip, take, meta } = paginate(req.query);
 *   const items = await prisma.foo.findMany({ skip, take, ... });
 *   const total = await prisma.foo.count({ where });
 *   res.json({ ...meta(total), items });
 */
function paginate(query) {
  const page  = Math.max(1, parseInt(query.page)  || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit) || 20));
  const skip  = (page - 1) * limit;

  function meta(total) {
    return {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    };
  }

  return { skip, take: limit, page, limit, meta };
}

module.exports = { paginate };