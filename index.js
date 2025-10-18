require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const cookieParser = require("cookie-parser");
const connectDB = require("./db");

// --- Import Routes -----------------------------------------------------
const announcementsRouter = require("./routes/announcements");
const signInRouter = require("./routes/signIn");
const adminProfileRouter = require("./routes/adminProfile");
const calendarRouter = require("./routes/calendar");
const searchRouter = require("./routes/search");
// --- Initialize App ----------------------------------------------------
const app = express();

// --- Middleware --------------------------------------------------------

// ✅ CORS Configuration
const allowedOrigins = [
  "http://127.0.0.1:5500", // local dev (vanilla HTML/JS)
  "http://localhost:5500", // local dev
  "https://infoboard-csc-grp15.netlify.app", // production (no trailing slash!)
];

// Parse JSON and cookies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: function (origin, callback) {
      // Allow no-origin requests (like Postman or curl)
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        console.warn("Blocked by CORS:", origin);
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true, // allow cookies and auth headers
  })
);
// ✅ Static Files
app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// --- Routes ------------------------------------------------------------
app.use("/api/announcements", announcementsRouter);
app.use("/api/admin/profile", adminProfileRouter);
app.use("/", signInRouter); // POST /login
app.use("/api/events", calendarRouter);

app.use("/api/search", searchRouter);

// --- Default Route -----------------------------------------------------
app.get("/", (req, res) => {
  res.send("🚀 Server is up and running!");
});

// --- Start Server ------------------------------------------------------
const PORT = process.env.PORT || 3000;
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ Server running at: http://localhost:${PORT}`);
  });
});
