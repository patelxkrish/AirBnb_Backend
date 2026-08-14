const express = require("express");
const listingController = require("../controllers/listing.controller");
const reviewController = require("../controllers/review.controller");
const { isLoggedIn, isOwner } = require("../middleware/auth.middleware");
const upload = require("../middleware/upload.middleware");

const router = express.Router();

router.get("/allListings", listingController.getAllListings);
router.get("/listing/:id", listingController.getListingById);

router.post(
  "/newlist",
  isLoggedIn,
  upload.single("image"),
  listingController.createListing,
);

router.post(
  "/listing/:id/edit",
  isLoggedIn,
  isOwner,
  upload.single("image"),
  listingController.updateListing,
);

router.delete(
  "/listing/:id/delete",
  isLoggedIn,
  isOwner,
  listingController.deleteListing,
);

// Reviews are nested under a listing
router.post("/listing/:id/reviews", isLoggedIn, reviewController.addReview);
router.put(
  "/listing/:id/reviews/:reviewId",
  isLoggedIn,
  reviewController.updateReview,
);
router.delete(
  "/listing/:id/reviews/:reviewId",
  isLoggedIn,
  reviewController.deleteReview,
);

module.exports = router;
