const express = require("express");
const router = express.Router();
const signInController = require("../controllers/signInController");

// POST /login
router.post("/login", signInController.signIn);

module.exports = router;
