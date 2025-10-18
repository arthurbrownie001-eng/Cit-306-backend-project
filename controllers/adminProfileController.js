const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");

// GET /api/admin/profile
exports.getProfile = async (req, res) => {
  try {
    const office_ID = req.user && req.user.office_ID;
    if (!office_ID)
      return res.status(401).json({ message: "Not authenticated" });

    const admin = await Admin.findOne({ office_ID }).select(
      "adminName office email phone office_ID"
    );
    if (!admin) return res.status(404).json({ message: "Admin not found" });

    return res.json({
      adminName: admin.adminName,
      office: admin.office,
      email: admin.email || "",
      phone: admin.phone || "",
    });
  } catch (err) {
    console.error("Get profile error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// POST /api/admin/profile
// body: { email, phone, newPassword }
exports.updateProfile = async (req, res) => {
  try {
    const office_ID = req.user && req.user.office_ID;
    if (!office_ID)
      return res.status(401).json({ message: "Not authenticated" });

    const { email, phone, newPassword } = req.body;

    const update = {};
    if (email !== undefined) update.email = email;
    if (phone !== undefined) update.phone = phone;
    if (newPassword) {
      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash(newPassword, salt);
      update.password = hash;
    }

    const updated = await Admin.findOneAndUpdate(
      { office_ID },
      { $set: update },
      { new: true }
    ).select("adminName office email phone");

    if (!updated) return res.status(404).json({ message: "Admin not found" });

    return res.json({
      message: "Profile updated",
      adminName: updated.adminName,
      office: updated.office,
    });
  } catch (err) {
    console.error("Update profile error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};
