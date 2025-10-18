const mongoose = require("mongoose");

const AnnouncementSchema = new mongoose.Schema({
  office: { type: String, default: "Unknown Office" },
  adminName: { type: String, default: "Unknown Admin" },
  title: { type: String, required: true },
  body: { type: String, required: true },
  // allow flexible types so clients don't get rejected for casing/other values
  type: { type: String, required: true },
  date_posted: { type: Date, default: Date.now },
  attachment_url: { type: String },
  admin_id: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
});

module.exports = mongoose.model("Announcement", AnnouncementSchema);
