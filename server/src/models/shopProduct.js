const mongoose = require("mongoose");

const shopProductSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    desc: {
      type: String,
      default: ""
    },
    size1: String,
    price1: String,
    size2: String,
    price2: String,
    imgurl: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

shopProductSchema.index({
  title: "text",
  desc: "text"
});

module.exports = mongoose.model("shopproduct", shopProductSchema);

