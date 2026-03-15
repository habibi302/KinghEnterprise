const express = require("express");
const adminController = require("../controllers/adminController");
const catalogController = require("../controllers/catalogController");
const mediaController = require("../controllers/mediaController");
const orderController = require("../controllers/orderController");
const upload = require("../config/upload");

const router = express.Router();

router.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

router.get("/admin/credentials", adminController.getAdminCredentials);

router.get("/popular-products", catalogController.listPopularProducts);
router.post("/popular-products", upload.single("productImage"), catalogController.createPopularProduct);

router.get("/shop-products", catalogController.listShopProducts);
router.get("/shop-products/:productId", catalogController.getShopProduct);
router.post("/shop-products", upload.single("productImage"), catalogController.createShopProduct);
router.post("/shop-products/search", catalogController.searchProducts);

router.get("/orders", orderController.listOrders);
router.post("/orders", upload.single("image"), orderController.createOrder);

router.get("/gallery", mediaController.listGalleryPhotos);
router.post("/gallery", upload.single("image"), mediaController.createGalleryPhoto);

router.get("/carousel-banners", mediaController.listCarouselBanners);
router.post("/carousel-banners", upload.single("banner"), mediaController.createCarouselBanner);

module.exports = router;

