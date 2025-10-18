const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI); // Modern Mongoose auto-handles parser options
    const conn = mongoose.connection;
    console.log(`MongoDB connected ✅  db: ${conn.name} host: ${conn.host}`);
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1); // stops server if DB fails
  }
}

module.exports = connectDB;