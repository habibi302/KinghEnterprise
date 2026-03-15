const mongoose = require("mongoose");

const carouselBannerSchema = new mongoose.Schema(
  {
    src: {
      type: String,
      required: true,
      trim: true
    },
    width: Number,
    height: Number
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("carouselbanners", carouselBannerSchema);

