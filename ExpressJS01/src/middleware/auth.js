const jwt = require("jsonwebtoken");
const pool = require("../config/db");

module.exports = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Unauthorized: Thiếu token" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const [rows] = await pool.query(
      "SELECT id, name, email FROM users WHERE id = ?",
      [decoded.id],
    );
    if (!rows[0]) throw new Error("User không tồn tại");

    req.user = rows[0];
    next();
  } catch (err) {
    res.status(403).json({ error: "Token không hợp lệ hoặc đã hết hạn" });
  }
};
