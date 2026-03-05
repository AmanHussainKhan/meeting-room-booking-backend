const express = require("express");
const router = express.Router();


const userController = require("../controllers/user.controller");
const { protect } = require("../middlewares/auth.middleware");

// Create user


// http://localhost:5000/api/users/create
router.post("/create", userController.createUser);


// http://localhost:5000/api/users/login
router.post("/login", userController.loginUser);


// http://localhost:5000/api/users/profile
router.get("/profile", protect, userController.getProfile);


// http://localhost:5000/api/users/profile
router.post("/approve/:id", protect, userController.approveEmployee);


router.put("/assign-manager", protect, userController.assignManager);


module.exports = router;