const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    cName: {
      type: String,
      default: ""
    },
    country: {
      type: String,
      required: true
    },
    address: {
      type: String,
      required: true
    },
    town: {
      type: String,
      required: true
    },
    state: {
      type: String,
      required: true
    },
    zipCode: String,
    phoneNumber: String,
    email: {
      type: String,
      required: true,
      trim: true
    },
    subTotal: String,
    total: String,
    message: String,
    imgurl: String,
    orderedProduct: {
      type: Array,
      default: []
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("order", orderSchema);

