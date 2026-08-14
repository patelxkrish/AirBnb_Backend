const express = require("express");
const authRoutes = require("./auth.routes");
const listingRoutes = require("./listing.routes");
const searchRoutes = require("./search.routes");

const router = express.Router();

router.use(authRoutes);
router.use(listingRoutes);
router.use(searchRoutes);

module.exports = router;
