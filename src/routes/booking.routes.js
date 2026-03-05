const express = require("express");
const router = express.Router();
const {createBooking,getMyBookings,cancelBooking,approveBooking } = require("../controllers/booking.controller");


router.post("/create", createBooking);


// http://localhost:5777/api/bookings/my
router.get("/my-bookings", getMyBookings);


// http://localhost:5777/api/bookings/delete/3
router.delete("/delete/:id", cancelBooking);

router.patch("/:id/approve", approveBooking);

module.exports = router;