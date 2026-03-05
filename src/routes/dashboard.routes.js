 const express = require("express");
const router = express.Router();

const dashboardController = require("../controllers/dashboard.controller");
const { protect, authorizeRoles } = require("../middlewares/auth.middleware");

// GET /api/dashboard/stats
router.get(
  "/stats",
//   protect,
//   authorizeRoles("ADMIN", "MANAGER"),
  dashboardController.getDashboardStats
);

module.exports = router;