const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
  adminName: {
    type: String,
    required: true,
  },
  title: {
    type: String, // Prof., Dr., Comr., Hon., etc.
    required: true,
  },
  office: {
    type: String, // HOD, SEC, BSR, etc.
    required: true,
  },
  office_ID: {
    type: String, // Initial password, also acts as unique identifier
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: false,
  },
  phone: {
    type: String,
    required: false,
  },
  password: {
    type: String, // Hashed password
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Admin = mongoose.model("Admin", adminSchema);

module.exports = Admin;
