const express = require("express");
const searchController = require("../controllers/search.controller");

const router = express.Router();

router.get("/search", searchController.search);
router.get("/suggest", searchController.suggest);

module.exports = router;
