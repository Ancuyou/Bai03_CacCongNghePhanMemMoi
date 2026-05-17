const pool = require("../config/db");

module.exports = {
  findByEmail: async (email) => {
    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [
      email,
    ]);
    return rows[0];
  },
  create: async (user) => {
    const [result] = await pool.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [user.name, user.email, user.password],
    );
    return result.insertId;
  },
  updateResetToken: async (email, token, expires) => {
    await pool.query(
      "UPDATE users SET reset_token = ?, reset_token_expires = ? WHERE email = ?",
      [token, expires, email],
    );
  },
  findByResetToken: async (token) => {
    const [rows] = await pool.query(
      "SELECT * FROM users WHERE reset_token = ? AND reset_token_expires > NOW()",
      [token],
    );
    return rows[0];
  },
  updatePassword: async (id, hashedPassword) => {
    await pool.query(
      "UPDATE users SET password = ?, reset_token = NULL, reset_token_expires = NULL WHERE id = ?",
      [hashedPassword, id],
    );
  },
};
