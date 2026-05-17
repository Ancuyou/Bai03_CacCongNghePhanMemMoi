const express = require("express");
const router = express.Router();
const articleController = require("../controllers/articleController");

router.get("/latest", articleController.getLatest);
router.get("/:slug", articleController.getDetail);

module.exports = router;

