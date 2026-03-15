const Order = require("../models/order");
const { serializeDocument } = require("../utils/serializers");

function toArray(value) {
  if (Array.isArray(value)) {
    return value;
  }

  if (typeof value === "undefined") {
    return [];
  }

  return [value];
}

async function listOrders(req, res, next) {
  try {
    const orders = await Order.find({}).sort({ createdAt: -1 }).lean();
    res.json(orders.map((order) => serializeDocument(order, ["imgurl"])));
  } catch (error) {
    next(error);
  }
}

async function createOrder(req, res, next) {
  try {
    const titles = toArray(req.body["productsTitle[]"] || req.body.productsTitle);
    const prices = toArray(req.body["productsPrice[]"] || req.body.productsPrice);
    const quantities = toArray(req.body["productsQty[]"] || req.body.productsQty);
    const sizes = toArray(req.body["productsSize[]"] || req.body.productsSize);
    const imageUrls = toArray(req.body["productsImgurl[]"] || req.body.productsImgurl);

    const orderedProduct = titles.map((title, index) => ({
      title,
      price: prices[index],
      qty: quantities[index],
      size: sizes[index],
      imgurl: imageUrls[index]
    }));

    const order = await Order.create({
      name: req.body.name,
      cName: req.body.cName,
      country: req.body.country,
      address: req.body.address,
      town: req.body.town,
      state: req.body.state,
      zipCode: req.body.zipCode,
      phoneNumber: req.body.phoneNumber,
      email: req.body.email,
      subTotal: req.body.subTotal,
      total: req.body.total,
      message: req.body.message,
      imgurl: req.file ? req.file.path : "",
      orderedProduct
    });

    res.status(201).json({
      message: "Order created successfully.",
      order: serializeDocument(order, ["imgurl"])
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listOrders,
  createOrder
};

