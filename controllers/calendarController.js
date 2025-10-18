// controllers/eventController.js
const Event = require("../models/Calendar");
const path = require("path");
const fs = require("fs");

// ✅ Create a new event (with optional flier upload)
exports.createEvent = async (req, res) => {
  try {
    const { title, description, date, time, venue, link } = req.body;

    // Handle uploaded flier
    let flier_url = "";
    if (req.file) {
      flier_url = `/uploads/events/${req.file.filename}`;
    }

    const event = new Event({
      title,
      description,
      date,
      time,
      venue,
      link,
      flier_url,
    });

    await event.save();
    res.status(201).json({ message: "Event created successfully!", event });
  } catch (err) {
    console.error("Error creating event:", err);
    res.status(500).json({ error: "Failed to create event" });
  }
};

// ✅ Get all events
exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ date_posted: -1 });
    res.status(200).json(events);
  } catch (err) {
    console.error("Error fetching events:", err);
    res.status(500).json({ error: "Failed to fetch events" });
  }
};

// ✅ Get single event by ID
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ error: "Event not found" });
    res.status(200).json(event);
  } catch (err) {
    console.error("Error fetching event:", err);
    res.status(500).json({ error: "Failed to fetch event" });
  }
};

// ✅ Update an existing event
exports.updateEvent = async (req, res) => {
  try {
    const { title, description, date, time, venue, link, adminName, office } =
      req.body;

    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ error: "Event not found" });

    // If new flier uploaded, delete old one (if exists)
    if (req.file) {
      if (event.flier_url) {
        const oldPath = path.join(__dirname, "..", event.flier_url);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      event.flier_url = `/uploads/events/${req.file.filename}`;
    }

    // Update fields
    event.title = title || event.title;
    event.description = description || event.description;
    event.date = date || event.date;
    event.time = time || event.time;
    event.venue = venue || event.venue;
    event.link = link || event.link;

    await event.save();
    res.status(200).json({ message: "Event updated successfully", event });
  } catch (err) {
    console.error("Error updating event:", err);
    res.status(500).json({ error: "Failed to update event" });
  }
};

// ✅ Delete event
exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ error: "Event not found" });

    // Delete flier file if it exists
    if (event.flier_url) {
      const filePath = path.join(__dirname, "..", event.flier_url);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await Event.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Event deleted successfully" });
  } catch (err) {
    console.error("Error deleting event:", err);
    res.status(500).json({ error: "Failed to delete event" });
  }
};
