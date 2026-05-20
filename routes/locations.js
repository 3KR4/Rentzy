const express = require("express");
const router  = express.Router();

const {
  listCountries, createCountry, updateCountry, deleteCountry,
  listGovernorates, createGovernorate, updateGovernorate, deleteGovernorate,
  listCities, createCity, updateCity, deleteCity,
} = require("../controllers/locations");

const { authenticate } = require("../middlewares/auth");
const { requireRole }  = require("../middlewares/roles");

// Public reads
router.get("/countries",              listCountries);
router.get("/governorates",           listGovernorates);
router.get("/cities",                 listCities);

// Admin writes
router.post("/countries",             authenticate, requireRole("ADMIN","SUPERADMIN"), createCountry);
router.put("/countries/:id",          authenticate, requireRole("ADMIN","SUPERADMIN"), updateCountry);
router.delete("/countries/:id",       authenticate, requireRole("SUPERADMIN"),         deleteCountry);

router.post("/governorates",          authenticate, requireRole("ADMIN","SUPERADMIN"), createGovernorate);
router.put("/governorates/:id",       authenticate, requireRole("ADMIN","SUPERADMIN"), updateGovernorate);
router.delete("/governorates/:id",    authenticate, requireRole("SUPERADMIN"),         deleteGovernorate);

router.post("/cities",                authenticate, requireRole("ADMIN","SUPERADMIN"), createCity);
router.put("/cities/:id",             authenticate, requireRole("ADMIN","SUPERADMIN"), updateCity);
router.delete("/cities/:id",          authenticate, requireRole("SUPERADMIN"),         deleteCity);

module.exports = router;