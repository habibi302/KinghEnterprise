const CarouselBanner = require("../models/carouselBanner");
const GalleryPhoto = require("../models/galleryPhoto");
const { serializeDocument } = require("../utils/serializers");

async function listGalleryPhotos(req, res, next) {
  try {
    const photos = await GalleryPhoto.find({}).sort({ createdAt: -1 }).lean();
    res.json(photos.map((photo) => serializeDocument(photo, ["src"])));
  } catch (error) {
    next(error);
  }
}

async function createGalleryPhoto(req, res, next) {
  try {
    if (!req.file) {
      res.status(400).json({ message: "Gallery image is required." });
      return;
    }

    const photo = await GalleryPhoto.create({
      src: req.file.path,
      width: Number(req.body.width) || undefined,
      height: Number(req.body.height) || undefined
    });

    res.status(201).json({
      message: "Gallery photo uploaded successfully.",
      photo: serializeDocument(photo, ["src"])
    });
  } catch (error) {
    next(error);
  }
}

async function listCarouselBanners(req, res, next) {
  try {
    const banners = await CarouselBanner.find({}).sort({ createdAt: -1 }).lean();
    res.json(banners.map((banner) => serializeDocument(banner, ["src"])));
  } catch (error) {
    next(error);
  }
}

async function createCarouselBanner(req, res, next) {
  try {
    if (!req.file) {
      res.status(400).json({ message: "Carousel banner is required." });
      return;
    }

    const banner = await CarouselBanner.create({
      src: req.file.path,
      width: Number(req.body.width) || undefined,
      height: Number(req.body.height) || undefined
    });

    res.status(201).json({
      message: "Carousel banner uploaded successfully.",
      banner: serializeDocument(banner, ["src"])
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listGalleryPhotos,
  createGalleryPhoto,
  listCarouselBanners,
  createCarouselBanner
};

