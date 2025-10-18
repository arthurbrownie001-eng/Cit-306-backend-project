const express = require("express");
const router = express.Router();
const { searchContent } = require("../controllers/searchController");

// GET /api/search?q=term&type=event|announcement|archive
router.get("/", searchContent);

module.exports = router;
