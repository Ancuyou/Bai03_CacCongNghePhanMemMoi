const express = require("express");
const router = express.Router();
const userRoutes = require("./user");
const productRoutes = require("./product");
const articleRoutes = require("./article");
const homeController = require("../controllers/homeController");
const authMiddleware = require("../middleware/auth");

// Gắn các route user vào /api/auth/*
router.use("/auth", userRoutes);
router.use("/products", productRoutes);
router.use("/articles", articleRoutes);

// Route trang chủ (cần xác thực)
router.get("/home", authMiddleware, homeController.getHome);

module.exports = router;
