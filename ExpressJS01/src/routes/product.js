const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");

router.get("/", productController.getHomepage);
router.get("/search", productController.search);
router.get("/categories", productController.getCategories);
router.get("/:slug", productController.getDetail);

module.exports = router;
