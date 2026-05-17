const pool = require("../config/db");

module.exports = {
  findLatest: async (limit = 3) => {
    const [rows] = await pool.query(
      "SELECT * FROM articles WHERE status = 'published' ORDER BY created_at DESC LIMIT ?",
      [limit],
    );
    return rows;
  },

  findBySlug: async (slug) => {
    const [rows] = await pool.query(
      "SELECT * FROM articles WHERE slug = ? AND status = 'published'",
      [slug],
    );
    return rows[0];
  },
};

