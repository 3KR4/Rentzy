const express = require("express");
const router  = express.Router();

const {
  createBooking, myBookings, receivedBookings,
  getBookingById, updateBookingStatus, listAllBookings,
} = require("../controllers/bookings");

const { authenticate } = require("../middlewares/auth");
const { requireRole }  = require("../middlewares/roles");

router.use(authenticate);

router.get("/",           requireRole("ADMIN", "SUPERADMIN"), listAllBookings);
router.post("/",          createBooking);
router.get("/mine",       myBookings);
router.get("/received",   receivedBookings);
router.get("/:id",        getBookingById);
router.patch("/:id/status", updateBookingStatus);

module.exports = router;