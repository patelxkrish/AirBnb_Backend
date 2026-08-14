const Listing = require("../models/listing.model");

async function getAllListings(req, res) {
  try {
    const listings = await Listing.find({});
    res.json(listings);
  } catch (err) {
    res.status(500).json({ error: "Listing not found", details: err.message });
  }
}

async function getListingById(req, res) {
  try {
    const listing = await Listing.findById(req.params.id).populate({
      path: "reviews",
      populate: { path: "author", select: "username" },
    });
    if (!listing) return res.status(404).json({ error: "Listing not found" });
    res.json(listing);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
}

async function createListing(req, res) {
  try {
    const { title, description, price, location, country } = req.body;
    const newListing = new Listing({
      title,
      description,
      price,
      location,
      country,
      ownerId: req.user._id,
      image: { url: req.file.path, filename: req.file.filename },
    });

    await newListing.save();
    res.json({ message: "Listing created", listing: newListing });
  } catch (err) {
    console.error("Error creating listing:", err);
    res.status(500).json({ error: "Server error", details: err.message });
  }
}

async function updateListing(req, res) {
  try {
    const { title, description, price, location, country } = req.body;
    const updateData = { title, description, price, location, country };

    if (req.file) {
      updateData.image = { url: req.file.path, filename: req.file.filename };
    }

    const updatedListing = await Listing.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true },
    );

    if (!updatedListing)
      return res.status(404).json({ error: "Listing not found" });
    res.json(updatedListing);
  } catch (err) {
    console.error("Error updating listing:", err);
    res.status(500).json({ error: "Server Error", details: err.message });
  }
}

async function deleteListing(req, res) {
  try {
    await Listing.findByIdAndDelete(req.params.id);
    res.json({
      message: "Listing and associated reviews deleted",
      id: req.params.id,
    });
  } catch (err) {
    res.status(500).json({ error: "Listing Not Found", details: err.message });
  }
}

module.exports = {
  getAllListings,
  getListingById,
  createListing,
  updateListing,
  deleteListing,
};
