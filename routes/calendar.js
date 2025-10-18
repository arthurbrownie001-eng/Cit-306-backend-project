// routes/eventRoutes.js
const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} = require("../controllers/calendarController");

// ✅ Configure Multer for event flier uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads/events"));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(
      null,
      file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname)
    );
  },
});

// Only allow images (for event fliers)
const fileFilter = (req, file, cb) => {
  const allowed = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
  if (allowed.includes(file.mimetype)) cb(null, true);
  else cb(new Error("Only image files are allowed!"), false);
};

const upload = multer({ storage, fileFilter });

// ✅ ROUTES

// Create event (with optional flier)
router.post("/", upload.single("flier"), createEvent);

// Get all events
router.get("/", getEvents);

// Get single event
router.get("/:id", getEventById);

// Update event (optional new flier)
router.put("/:id", upload.single("flier"), updateEvent);

// Delete event
router.delete("/:id", deleteEvent);

module.exports = router;
