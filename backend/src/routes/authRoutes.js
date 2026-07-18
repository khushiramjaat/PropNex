const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  addCredits,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get(
  "/profile",
  protect,
  getProfile
);

router.put(
  "/profile",
  protect,
  upload.single("photo"),
  updateProfile
);

router.post(
  "/add-credits",
  protect,
  addCredits
);

module.exports = router;