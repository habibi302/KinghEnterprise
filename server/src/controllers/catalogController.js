const PopularProduct = require("../models/popularProduct");
const ShopProduct = require("../models/shopProduct");
const { serializeDocument } = require("../utils/serializers");

async function createPopularProduct(req, res, next) {
  try {
    if (!req.file) {
      res.status(400).json({ message: "Product image is required." });
      return;
    }

    const product = await PopularProduct.create({
      title: req.body.title,
      desc: req.body.desc,
      size1: req.body.size1,
      price1: req.body.price1,
      size2: req.body.size2,
      price2: req.body.price2,
      imgurl: req.file.path
    });

    res.status(201).json({
      message: "Popular product created successfully.",
      product: serializeDocument(product, ["imgurl"])
    });
  } catch (error) {
    next(error);
  }
}

async function listPopularProducts(req, res, next) {
  try {
    const products = await PopularProduct.find({}).sort({ createdAt: -1 }).lean();
    res.json(products.map((product) => serializeDocument(product, ["imgurl"])));
  } catch (error) {
    next(error);
  }
}

async function createShopProduct(req, res, next) {
  try {
    if (!req.file) {
      res.status(400).json({ message: "Product image is required." });
      return;
    }

    const product = await ShopProduct.create({
      title: req.body.title,
      desc: req.body.desc,
      size1: req.body.size1,
      price1: req.body.price1,
      size2: req.body.size2,
      price2: req.body.price2,
      imgurl: req.file.path
    });

    res.status(201).json({
      message: "Shop product created successfully.",
      product: serializeDocument(product, ["imgurl"])
    });
  } catch (error) {
    next(error);
  }
}

async function listShopProducts(req, res, next) {
  try {
    const products = await ShopProduct.find({}).sort({ createdAt: -1 }).lean();
    res.json(products.map((product) => serializeDocument(product, ["imgurl"])));
  } catch (error) {
    next(error);
  }
}

async function getShopProduct(req, res, next) {
  try {
    const product = await ShopProduct.findById(req.params.productId).lean();

    if (!product) {
      res.status(404).json({ message: "Product not found." });
      return;
    }

    res.json(serializeDocument(product, ["imgurl"]));
  } catch (error) {
    next(error);
  }
}

async function searchProducts(req, res, next) {
  try {
    const keyword = (req.body.keyword || "").trim();

    if (!keyword) {
      res.json([]);
      return;
    }

    let products = [];

    try {
      products = await ShopProduct.find(
        { $text: { $search: keyword } },
        { score: { $meta: "textScore" } }
      )
        .sort({ score: { $meta: "textScore" } })
        .lean();
    } catch (error) {
      const pattern = new RegExp(keyword, "i");
      products = await ShopProduct.find({
        $or: [{ title: pattern }, { desc: pattern }]
      }).lean();
    }

    res.json(products.map((product) => serializeDocument(product, ["imgurl"])));
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createPopularProduct,
  listPopularProducts,
  createShopProduct,
  listShopProducts,
  getShopProduct,
  searchProducts
};

