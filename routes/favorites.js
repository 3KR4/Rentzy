const express = require("express");
const router  = express.Router();

const { toggleFavorite, myFavorites } = require("../controllers/favorites");
const { authenticate }                = require("../middlewares/auth");

router.use(authenticate);

router.get("/",    myFavorites);
router.post("/",   toggleFavorite);

module.exports = router;