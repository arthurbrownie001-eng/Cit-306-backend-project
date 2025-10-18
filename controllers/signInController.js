const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// POST /login
exports.signIn = async (req, res) => {
  try {
    // accept either office_ID (matches schema/seed) or officeId (frontend variations)
    const { officeId, office_ID, password } = req.body;
    const officeKey = office_ID || officeId;

    // Basic validation
    if (!officeKey || !password) {
      return res
        .status(400)
        .json({ message: "Office ID and password are required" });
    }

    // Find admin by office_ID
    const admin = await Admin.findOne({ office_ID: officeKey });
    if (!admin) {
      return res
        .status(401)
        .json({ field: "office_ID", message: "Admin not found" });
    }

    // Check password against hashed password
    const match = await bcrypt.compare(password, admin.password);
    if (!match) {
      return res
        .status(401)
        .json({ field: "password", message: "Incorrect password" });
    }

    // Authentication successful -> issue JWT in an httpOnly cookie
    const payload = { office_ID: admin.office_ID, adminName: admin.adminName };
    const token = jwt.sign(payload, process.env.JWT_SECRET || "devsecret", {
      expiresIn: "24h",
    });

    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
    };

    res.cookie("auth_token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    });

    // Return token in body as a fallback for cross-origin dev (frontend can use
    // Authorization: Bearer <token> if the browser blocks cookies due to SameSite/Secure)
    return res.status(200).json({
      authenticated: 1,
      adminName: admin.adminName,
      office: admin.office,
      token,
    });
  } catch (err) {
    console.error("Sign-in error:", err);
    return res.status(500).json({ message: "Server error during sign-in" });
  }
};
