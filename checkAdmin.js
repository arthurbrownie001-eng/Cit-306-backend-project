// checkAdmins.js
require("dotenv").config();
const mongoose = require("mongoose");
const Admin = require("./models/Admin"); // path to your Admin model

const checkAdmins = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    const admins = await Admin.find({});
    console.log("Admins in database:", admins);

    mongoose.connection.close();
  } catch (err) {
    console.error("❌ Error:", err);
  }
};

checkAdmins();
