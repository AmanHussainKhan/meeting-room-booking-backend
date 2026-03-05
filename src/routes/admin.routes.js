const express = require("express");
const router = express.Router();

const {protect,authorizeRoles} = require("../middlewares/auth.middleware");
const adminController = require("../controllers/admin.controller");



// PUT /api/admin/approve/:id
router.put(
  "/approve/:id",  
  protect,
  authorizeRoles("ADMIN", "MANAGER"),
  adminController.approveUser
);

module.exports = router;