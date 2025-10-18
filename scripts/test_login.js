// scripts/test_login.js
// Simple test: login with a seeded admin and fetch profile using the returned cookie.
const fetch = global.fetch || require("node-fetch");

const BASE = "http://localhost:3000";

async function run() {
  try {
    // Use the first seeded admin office_ID
    const office_ID = "HOD48392CSc";
    const password = office_ID; // seed uses office_ID as initial password

    console.log("Logging in...");
    const loginRes = await fetch(`${BASE}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ office_ID, password }),
    });

    console.log("Login status:", loginRes.status);
    const cookies = loginRes.headers.get("set-cookie");
    console.log("Set-Cookie header:", cookies);
    const loginBody = await loginRes.json().catch(() => null);
    console.log("Login body:", loginBody);

    if (!cookies) {
      console.error(
        "No Set-Cookie header received. Cookie-based auth may not be working."
      );
      return;
    }

    // Use cookie to fetch profile
    console.log("Fetching profile with cookie...");
    const profileRes = await fetch(`${BASE}/api/admin/profile`, {
      method: "GET",
      headers: { Cookie: cookies },
    });

    console.log("Profile status:", profileRes.status);
    const profileBody = await profileRes.json().catch(() => null);
    console.log("Profile body:", profileBody);
  } catch (err) {
    console.error("Test error:", err);
  }
}

run();
const http = require("http");
const data = JSON.stringify({
  office_ID: "HOD48392CSc",
  password: "HOD48392CSc",
});
const opts = {
  hostname: "localhost",
  port: 3000,
  path: "/login",
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(data),
  },
};
const req = http.request(opts, (res) => {
  console.log("status", res.statusCode);
  let body = "";
  res.setEncoding("utf8");
  res.on("data", (chunk) => (body += chunk));
  res.on("end", () => console.log("body", body));
});
req.on("error", (e) => console.error("req error", e));
req.write(data);
req.end();
