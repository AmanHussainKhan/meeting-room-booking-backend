const express = require("express");
const router = express.Router();
const userRoutes = require("./user.routes");
const adminRoutes = require("./admin.routes");
const dashboardRoutes = require("./dashboard.routes");
const meetingRoomRoutes = require("./meetingRoom.routes");
const bookingRoutes = require("./booking.routes");




// Test route
router.get("/test", (req, res) => {
  res.json({ message: "Routes working ✅" });
});

// User routes
router.use("/users", userRoutes);

// admin routes
router.use("/admin", adminRoutes);


router.use("/dashboard", dashboardRoutes);


router.use("/meeting-room", meetingRoomRoutes);


router.use("/bookings", bookingRoutes);


module.exports = router;
