const jwt = require("jsonwebtoken");

module.exports = function requireAuth(req, res, next) {
  try {
    const token =
      (req.cookies && req.cookies.auth_token) ||
      (req.headers.authorization && req.headers.authorization.split(" ")[1]) ||
      req.headers["x-access-token"] ||
      req.query.token;
    if (!token) return res.status(401).json({ message: "Not authenticated" });

    const payload = jwt.verify(token, process.env.JWT_SECRET || "devsecret");
    req.user = payload;
    next();
  } catch (err) {
    console.error("Auth error:", err);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
