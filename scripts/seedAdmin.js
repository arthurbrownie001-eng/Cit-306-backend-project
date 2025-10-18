// scripts/seedAdmins.js
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("../models/Admin"); // adjust path if needed

const admins = [
  {
    adminName: "Okeka David",
    title: "Prof.",
    office: "Dean of Faculty",
    office_ID: "DFT10293CSc",
  },
  {
    adminName: "Chikere Godswill",
    title: "Dr.",
    office: "Department Secretary",
    office_ID: "DPS20485CSc",
  },
  {
    adminName: "IFeoma Nnaji",
    title: "Dr (MRS)",
    office: "Head of Department",
    office_ID: "HOD30957CSc",
  },
  {
    adminName: "Ekene Stanley",
    title: "Mr.",
    office: "Admission Office",
    office_ID: "DAO38476CSc",
  },
  {
    adminName: "Onyinyechi Nwosu",
    title: "Mrs.",
    office: "Chief Exam Officer",
    office_ID: "CEO57280CSc",
  },
  {
    adminName: "Ijeoma Ude",
    title: "Miss",
    office: "SIWES Coordinator",
    office_ID: "SWC68104CSc",
  },
  {
    adminName: "Obinna Azubuike",
    title: "Mr.",
    office: "Chief Lab Technician",
    office_ID: "CLT29418CSc",
  },
  {
    adminName: "Anita Egbesah",
    title: "Comr.",
    office: "Student President",
    office_ID: "PSD37529CSc",
  },
  {
    adminName: "Eze Daniel",
    title: "Comr.",
    office: "Student Secretary General",
    office_ID: "SGN46103CSc",
  },
  {
    adminName: "Chukwuemeka Felix",
    title: "Hon.",
    office: "Student Representative",
    office_ID: "SRP58912CSc",
  },
];

async function seedAdmins() {
  try {
    // Connect to DB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    // Hash passwords (using office_ID as initial password)
    for (const admin of admins) {
      const salt = await bcrypt.genSalt(10);
      admin.password = await bcrypt.hash(admin.office_ID, salt);
    }

    // Clear existing admins (optional)
    await Admin.deleteMany({});
    console.log("🗑 Cleared old admins");

    // Insert new admins
    await Admin.insertMany(admins);
    console.log("Seeded 10 admin/student accounts");

    process.exit();
  } catch (err) {
    console.error("Error seeding admins:", err);
    process.exit(1);
  }
}

seedAdmins();
