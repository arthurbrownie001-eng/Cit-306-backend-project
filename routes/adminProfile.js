const express = require("express");
const router = express.Router();
const auth = require("../midwares/auth");
const {
  getProfile,
  updateProfile,
} = require("../controllers/adminProfileController");

// get admin profile info
router.get("/", auth, getProfile);

// update admin profile info
router.post("/", auth, updateProfile);

module.exports = router;
