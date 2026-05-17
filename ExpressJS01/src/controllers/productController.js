const productService = require("../services/productService");

exports.getHomepage = async (req, res) => {
  try {
    const data = await productService.getHomepageData();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getDetail = async (req, res) => {
  try {
    const { slug } = req.params;
    const data = await productService.getProductDetail(slug);
    if (!data) {
      return res.status(404).json({ error: "Sản phẩm không tồn tại" });
    }
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.search = async (req, res) => {
  try {
    const result = await productService.searchProducts(req.query);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCategories = async (req, res) => {
  try {
    const categories = await productService.getCategories();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
