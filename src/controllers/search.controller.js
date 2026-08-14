const Listing = require("../models/listing.model");
const escapeRegex = require("../utils/escapeRegex");

async function search(req, res) {
  try {
    const { q } = req.query;
    if (!q) return res.json([]);

    const listings = await Listing.find({
      location: { $regex: escapeRegex(q), $options: "i" },
    });
    res.json(listings);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
}

async function suggest(req, res) {
  try {
    const { q } = req.query;
    if (!q) return res.json([]);

    const suggestions = await Listing.find({
      location: { $regex: escapeRegex(q), $options: "i" },
    })
      .limit(5)
      .select("location -_id");

    const uniqueLocations = [...new Set(suggestions.map((s) => s.location))];
    res.json(uniqueLocations);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
}

module.exports = { search, suggest };
