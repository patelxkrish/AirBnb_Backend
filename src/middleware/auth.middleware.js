const Listing = require("../models/listing.model");

function isLoggedIn(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.status(401).json({ error: "You must be logged in to access this route" });
}

async function isOwner(req, res, next) {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ error: "Listing not found" });

    if (!listing.ownerId.equals(req.user._id)) {
      return res
        .status(403)
        .json({ error: "Not authorized to modify this listing" });
    }
    next();
  } catch (err) {
    console.error("Ownership check error:", err);
    res.status(500).json({ error: "Server error" });
  }
}

module.exports = { isLoggedIn, isOwner };
