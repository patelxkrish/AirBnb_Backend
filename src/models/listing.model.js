const mongoose = require("mongoose");
const { Schema } = mongoose;
const Review = require("./review.model");

const DEFAULT_IMAGE_URL = "https://cdn.wallpapersafari.com/44/55/kp50Ri.jpg";

const listingSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    image: {
      filename: String,
      url: {
        type: String,
        default: DEFAULT_IMAGE_URL,
        set: (v) => (v === "" ? DEFAULT_IMAGE_URL : v),
      },
    },
    price: { type: Number, required: true, min: 0 },
    location: { type: String, required: true },
    country: { type: String, required: true },
    reviews: [{ type: Schema.Types.ObjectId, ref: "Review" }],
    ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true },
);

// Cascade-delete a listing's reviews whenever the listing itself is deleted
// via findOneAndDelete (findByIdAndDelete uses this under the hood).
listingSchema.pre("findOneAndDelete", async function (next) {
  try {
    const listing = await this.model.findOne(this.getFilter());
    if (listing) {
      await Review.deleteMany({ _id: { $in: listing.reviews } });
    }
    next();
  } catch (err) {
    next(err);
  }
});

module.exports = mongoose.model("Listing", listingSchema);
