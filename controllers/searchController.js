const Announcement = require("../models/Announcement");
const Event = require("../models/Calendar");

exports.searchContent = async (req, res) => {
  const { q, type } = req.query;

  if (!q) return res.status(400).json({ error: "Missing search query" });

  try {
    const regex = new RegExp(q, "i"); // case-insensitive

    let results = [];
    switch (type) {
      case "event":
        results = await Event.find({
          $or: [{ title: regex }, { description: regex }, { venue: regex }],
        }).sort({ date: -1 });
        break;

      case "announcement":
        results = await Announcement.find({
          $or: [{ title: regex }, { body: regex }, { type: regex }],
        }).sort({ date: -1 });
        break;

      case "archive":
        const ann = await Announcement.find({
          $or: [{ title: regex }, { body: regex }, { type: regex }],
        });
        const ev = await Event.find({
          $or: [{ title: regex }, { description: regex }, { venue: regex }],
        });
        results = [...ann, ...ev].sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        );
        break;

      default:
        // General search: combine both
        const announcements = await Announcement.find({
          $or: [{ title: regex }, { body: regex }],
        });
        const events = await Event.find({
          $or: [{ title: regex }, { description: regex }],
        });
        results = [...announcements, ...events];
    }

    res.json(results);
  } catch (error) {
    console.error("Search Error:", error);
    res.status(500).json({ error: "Server error during search" });
  }
};
