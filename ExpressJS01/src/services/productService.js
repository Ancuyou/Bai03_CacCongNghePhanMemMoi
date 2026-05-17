const productModel = require("../models/productModel");
const categoryModel = require("../models/categoryModel");
const articleModel = require("../models/articleModel");

exports.getHomepageData = async () => {
  const homepage = await productModel.getHomepageProducts();
  const categories = await categoryModel.findAll();
  const articles = await articleModel.findLatest(3);
  return { ...homepage, categories, articles };
};

exports.getProductDetail = async (slug) => {
  const product = await productModel.findBySlug(slug);
  if (!product) {
    return null;
  }

  const similar = product.category_id
    ? await productModel.findSimilar(product.id, product.category_id)
    : [];

  return { product, similar };
};

exports.searchProducts = async (filters) => {
  return productModel.search(filters);
};

exports.getCategories = async () => {
  return categoryModel.findAll();
};
