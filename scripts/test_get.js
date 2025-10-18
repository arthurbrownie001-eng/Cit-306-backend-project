const http = require("http");

http
  .get("http://localhost:3000/api/announcements", (res) => {
    console.log("status", res.statusCode);
    let body = "";
    res.setEncoding("utf8");
    res.on("data", (chunk) => (body += chunk));
    res.on("end", () => {
      try {
        const parsed = JSON.parse(body);
        console.log(
          "items:",
          Array.isArray(parsed) ? parsed.length : "not-array"
        );
        // print titles for quick view
        if (Array.isArray(parsed)) console.log(parsed.map((p) => p.title));
      } catch (e) {
        console.error("parse-error", e);
        console.log("raw:", body);
      }
    });
  })
  .on("error", (err) => console.error("request-error", err));
