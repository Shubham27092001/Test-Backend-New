const {
  registerUser,
  loginUser,
  getUserProfile,
} = require("../controllers/authController");
const express = require("express");
const authMiddleware = require("../middleware/authMiddelware");
const router = express.Router();

// Register route
router.post("/register", registerUser);
// Login route
router.post("/login", loginUser);
// Protected route user profile
router.get("/profile", authMiddleware, getUserProfile);

module.exports = router;
