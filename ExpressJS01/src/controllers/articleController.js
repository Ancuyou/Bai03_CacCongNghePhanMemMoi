const articleModel = require("../models/articleModel");

exports.getLatest = async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 3;
    const articles = await articleModel.findLatest(limit);
    res.json(articles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getDetail = async (req, res) => {
  try {
    const { slug } = req.params;
    const article = await articleModel.findBySlug(slug);
    if (!article) {
      return res.status(404).json({ error: "Bai viet khong ton tai" });
    }
    res.json(article);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

