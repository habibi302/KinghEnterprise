const AdminLoginData = require("../models/adminLoginData");
const CarouselBanner = require("../models/carouselBanner");
const GalleryPhoto = require("../models/galleryPhoto");
const PopularProduct = require("../models/popularProduct");
const ShopProduct = require("../models/shopProduct");
const seedData = require("../data/seedData");

async function seedCollectionIfEmpty(model, documents, label) {
  const count = await model.countDocuments();

  if (count > 0 || documents.length === 0) {
    return false;
  }

  await model.insertMany(documents);
  console.log(`Seeded ${documents.length} ${label}.`);
  return true;
}

async function seedDefaultData() {
  await seedCollectionIfEmpty(AdminLoginData, seedData.admins, "admin credentials");
  await seedCollectionIfEmpty(ShopProduct, seedData.shopProducts, "shop products");
  await seedCollectionIfEmpty(PopularProduct, seedData.popularProducts, "popular products");
  await seedCollectionIfEmpty(GalleryPhoto, seedData.galleryPhotos, "gallery photos");
  await seedCollectionIfEmpty(CarouselBanner, seedData.carouselBanners, "carousel banners");
}

module.exports = {
  seedDefaultData
};
