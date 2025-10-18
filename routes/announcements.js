const express = require("express");
const router = express.Router();
const announcementsController = require("../controllers/announcementsController");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Multer storage setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

// Multer with file type filter
const upload = multer({
  storage,
  fileFilter: function (req, file, cb) {
    const allowed = ["image/jpeg", "image/png", "application/pdf"];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error("Only PDF or images allowed"));
  },
});

// Routes
router.get("/", announcementsController.getAnnouncements);

// Debug endpoint: count and recent documents
router.get("/stats", async (req, res) => {
  try {
    const Announcement = require("../models/Announcement");
    const count = await Announcement.countDocuments();
    const recent = await Announcement.find({})
      .sort({ date_posted: -1 })
      .limit(20);
    res.json({ count, recent });
  } catch (err) {
    console.error("Error in /api/announcements/stats:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// POST announcement with file upload and error handling
router.post("/", (req, res, next) => {
  upload.single("attachment")(req, res, function (err) {
    if (err instanceof multer.MulterError) {
      // Multer-specific errors
      return res.status(400).json({ error: err.message });
    } else if (err) {
      // Other errors (like file type)
      return res.status(400).json({ error: err.message });
    }
    // Call controller if no error
    announcementsController.postAnnouncement(req, res);
  });
});

module.exports = router;
