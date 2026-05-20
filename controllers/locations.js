const prisma = require("../lib/prisma");
const { ok, created, noContent, notFound, serverError } = require("../utils/response");

// ─── COUNTRIES ───────────────────────────────────────────────────────────────
exports.listCountries = async (req, res) => {
  try {
    const countries = await prisma.countries.findMany({ orderBy: { id: "asc" } });
    return ok(res, countries);
  } catch (err) {
    return serverError(res, err);
  }
};

exports.createCountry = async (req, res) => {
  try {
    const country = await prisma.countries.create({ data: { name: req.body.name } });
    return created(res, country);
  } catch (err) {
    return serverError(res, err);
  }
};

exports.updateCountry = async (req, res) => {
  try {
    const updated = await prisma.countries.update({
      where: { id: Number(req.params.id) },
      data:  { name: req.body.name },
    });
    return ok(res, updated);
  } catch (err) {
    return serverError(res, err);
  }
};

exports.deleteCountry = async (req, res) => {
  try {
    await prisma.countries.delete({ where: { id: Number(req.params.id) } });
    return noContent(res);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── GOVERNORATES ────────────────────────────────────────────────────────────
exports.listGovernorates = async (req, res) => {
  try {
    const where = req.query.country_id ? { country_id: Number(req.query.country_id) } : {};
    const governorates = await prisma.governorates.findMany({ where, orderBy: { id: "asc" } });
    return ok(res, governorates);
  } catch (err) {
    return serverError(res, err);
  }
};

exports.createGovernorate = async (req, res) => {
  try {
    const gov = await prisma.governorates.create({
      data: { name: req.body.name, country_id: Number(req.body.country_id) },
    });
    return created(res, gov);
  } catch (err) {
    return serverError(res, err);
  }
};

exports.updateGovernorate = async (req, res) => {
  try {
    const updated = await prisma.governorates.update({
      where: { id: Number(req.params.id) },
      data:  { name: req.body.name },
    });
    return ok(res, updated);
  } catch (err) {
    return serverError(res, err);
  }
};

exports.deleteGovernorate = async (req, res) => {
  try {
    await prisma.governorates.delete({ where: { id: Number(req.params.id) } });
    return noContent(res);
  } catch (err) {
    return serverError(res, err);
  }
};

// ─── CITIES ──────────────────────────────────────────────────────────────────
exports.listCities = async (req, res) => {
  try {
    const where = req.query.governorate_id
      ? { governorate_id: Number(req.query.governorate_id) }
      : {};
    const cities = await prisma.cities.findMany({ where, orderBy: { id: "asc" } });
    return ok(res, cities);
  } catch (err) {
    return serverError(res, err);
  }
};

exports.createCity = async (req, res) => {
  try {
    const city = await prisma.cities.create({
      data: { name: req.body.name, governorate_id: Number(req.body.governorate_id) },
    });
    return created(res, city);
  } catch (err) {
    return serverError(res, err);
  }
};

exports.updateCity = async (req, res) => {
  try {
    const updated = await prisma.cities.update({
      where: { id: Number(req.params.id) },
      data:  { name: req.body.name },
    });
    return ok(res, updated);
  } catch (err) {
    return serverError(res, err);
  }
};

exports.deleteCity = async (req, res) => {
  try {
    await prisma.cities.delete({ where: { id: Number(req.params.id) } });
    return noContent(res);
  } catch (err) {
    return serverError(res, err);
  }
};