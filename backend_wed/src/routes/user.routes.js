const router = require("express").Router();
const {
  getProfile,
  updateProfile,
  changePassword,
  getPublicProfile,
} = require("../controllers/user.controller");
const { verifyToken } = require("../middlewares/auth.middleware");

// Private routes
router.get("/profile", verifyToken, getProfile);
router.put("/profile", verifyToken, updateProfile);
router.put("/change-password", verifyToken, changePassword);

// Public route
router.get("/public/:username", getPublicProfile);

module.exports = router;
