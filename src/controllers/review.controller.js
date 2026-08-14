const Listing = require("../models/listing.model");
const Review = require("../models/review.model");

async function addReview(req, res) {
  try {
    const { rating, comment } = req.body;
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ error: "Listing not found" });

    const review = new Review({
      rating,
      comment,
      author: req.user._id,
    });

    await review.save();

    listing.reviews.push(review._id);
    await listing.save({ validateModifiedOnly: true });

    res.json({ message: "Review added", review });
  } catch (err) {
    console.error("Error creating review:", err);
    res.status(500).json({ error: "Server error", details: err.message });
  }
}

async function updateReview(req, res) {
  try {
    const { rating, comment } = req.body;
    const review = await Review.findById(req.params.reviewId);
    if (!review) return res.status(404).json({ error: "Review not found" });

    if (!review.author.equals(req.user._id)) {
      return res
        .status(403)
        .json({ error: "Not authorized to edit this review" });
    }

    if (rating !== undefined) review.rating = rating;
    if (comment !== undefined) review.comment = comment;

    await review.save();
    res.json({ message: "Review updated", review });
  } catch (err) {
    console.error("Error updating review:", err);
    res.status(500).json({ error: "Server error", details: err.message });
  }
}

async function deleteReview(req, res) {
  try {
    const review = await Review.findById(req.params.reviewId);
    if (!review) return res.status(404).json({ error: "Review not found" });

    if (!review.author.equals(req.user._id)) {
      return res
        .status(403)
        .json({ error: "Not authorized to delete this review" });
    }

    await Listing.findByIdAndUpdate(req.params.id, {
      $pull: { reviews: req.params.reviewId },
    });

    await review.deleteOne();

    res.json({ message: "Review deleted", id: req.params.reviewId });
  } catch (err) {
    console.error("Error deleting review:", err);
    res.status(500).json({ error: "Server error", details: err.message });
  }
}

module.exports = { addReview, updateReview, deleteReview };
