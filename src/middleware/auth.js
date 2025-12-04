const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  const token = req.header("Authorization");

  if (!token) {
    return res.status(401).json({ error: "No token, authorization denied" });
  }

  try {
    const actualToken = token.replace("Bearer ", "").trim();
    const decoded = jwt.verify(actualToken, process.env.JWT_SECRET);

    req.user = decoded; // contains { id: ... }
    next();
  } catch (err) {
    console.error("Auth error:", err);
    res.status(401).json({ error: "Token is not valid" });
  }
};
