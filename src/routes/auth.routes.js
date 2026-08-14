const express = require("express");
const passport = require("passport");
const authController = require("../controllers/auth.controller");
const rateLimit = require("../middleware/rateLimit.middleware");

const router = express.Router();

// 10 requests / 15 min / IP on the auth endpoints that are most worth throttling
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10 });

router.post("/signup", authLimiter, authController.signup);
router.post(
  "/login",
  authLimiter,
  passport.authenticate("local"),
  authController.login,
);
router.post("/logout", authController.logout);
router.get("/me", authController.getCurrentUser);

module.exports = router;
