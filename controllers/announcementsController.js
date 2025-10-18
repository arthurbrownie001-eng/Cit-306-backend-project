const Announcement = require("../models/Announcement");

// ✅ GET /api/announcements (fetch ALL, newest first)
exports.getAnnouncements = async (req, res) => {
  try {
    const announcements = await Announcement.find({}).sort({ date_posted: -1 }); // latest first

    res.json(announcements);
  } catch (err) {
    console.error("Error fetching announcements:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// ✅ POST /api/announcements
exports.postAnnouncement = async (req, res) => {
  try {
    const { office, adminName, datePosted, title, body, type } = req.body;

    console.log("POST /api/announcements body:", req.body);
    console.log("POST /api/announcements file:", req.file);

    // Validate required fields
    if (!title || !body || !type) {
      return res
        .status(400)
        .json({ error: "Title, body, and type are required" });
    }

    // ✅ Create announcement with uploaded file if available
    const newAnnouncement = new Announcement({
      office: office || "Unknown Office",
      adminName: adminName || "Unknown Admin",
      date_posted: datePosted ? new Date(datePosted) : new Date(),
      title,
      body,
      type,
      attachment_url: req.file ? `/uploads/${req.file.filename}` : null,
    });

    const saved = await newAnnouncement.save();
    console.log("Announcement saved:", saved);

    res.status(201).json({
      message: "Announcement posted successfully",
      announcement: saved,
    });
  } catch (err) {
    console.error("Error posting announcement:", err);
    res.status(500).json({ error: "Failed to post announcement" });
  }
};
