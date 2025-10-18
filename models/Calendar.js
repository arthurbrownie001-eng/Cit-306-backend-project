// File: models/Event.js
const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    venue: { type: String, required: true, trim: true },
    link: { type: String, trim: true },
    flier_url: { type: String }, // ✅ Stored path to uploaded flier (image or pdf)
  },
  { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);
