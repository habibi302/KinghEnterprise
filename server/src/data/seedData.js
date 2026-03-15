const path = require("path");
const fs = require("fs");
const { uploadsDir } = require("../config/env");

function buildImagePath(fileName) {
  return `/populerproductimage/${fileName}`;
}

function imageExists(fileName) {
  return fs.existsSync(path.join(uploadsDir, fileName));
}

const shopProducts = [
  {
    title: "Retractable Banner Stand",
    desc: "Portable banner display for storefronts, trade shows, and events.",
    size1: '33" x 81" Print Only',
    price1: "85",
    size2: '33" x 81" With Stand',
    price2: "145",
    imgurl: buildImagePath("2021-12-25T05-12-45.638Zpop-up-banners-vs-retractable-banners-1.jpg")
  },
  {
    title: "Business Cards",
    desc: "Premium business cards for everyday networking and brand visibility.",
    size1: "500 Cards",
    price1: "38",
    size2: "1000 Cards",
    price2: "65",
    imgurl: buildImagePath("2021-12-21T22-46-41.432ZFree-Minimal-Modern-Business-Card-Design-1180x664.jpg")
  },
  {
    title: "Brochures",
    desc: "Clean brochure layouts for menus, service guides, and handouts.",
    size1: "Half Fold",
    price1: "95",
    size2: "Tri Fold",
    price2: "120",
    imgurl: buildImagePath("2022-01-31T15-35-11.487ZBroucer.jpg")
  },
  {
    title: "Flyer Prints",
    desc: "Full-color flyer printing for promotions, church events, and local campaigns.",
    size1: "A5 Flyers",
    price1: "55",
    size2: "A4 Flyers",
    price2: "88",
    imgurl: buildImagePath("2021-12-21T22-23-06.837ZFree-Creative-A4-Flyer-Design-Template-870x489.jpg")
  },
  {
    title: "Coupon Sheets",
    desc: "Marketing coupon prints that help businesses drive repeat visits.",
    size1: '5" x 7" Stack',
    price1: "49",
    size2: '8.5" x 11" Stack',
    price2: "82",
    imgurl: buildImagePath("2021-12-25T05-16-42.340ZFood Coupne.jpg")
  },
  {
    title: "Custom Hat Branding",
    desc: "Branded cap design and print services for teams, shops, and promotions.",
    size1: "Front Logo",
    price1: "30",
    size2: "Premium Finish",
    price2: "42",
    imgurl: buildImagePath("2021-12-19T19-06-50.338ZHat design-Recovered.png")
  }
].filter((product) => imageExists(product.imgurl.replace("/populerproductimage/", "")));

const popularProducts = shopProducts.slice(0, 4);

const galleryPhotos = [
  {
    src: buildImagePath("2021-12-25T05-12-45.638Zpop-up-banners-vs-retractable-banners-1.jpg"),
    width: 4,
    height: 3
  },
  {
    src: buildImagePath("2021-12-21T22-46-41.432ZFree-Minimal-Modern-Business-Card-Design-1180x664.jpg"),
    width: 4,
    height: 3
  },
  {
    src: buildImagePath("2021-12-21T22-23-06.837ZFree-Creative-A4-Flyer-Design-Template-870x489.jpg"),
    width: 4,
    height: 3
  },
  {
    src: buildImagePath("2021-12-19T19-06-50.338ZHat design-Recovered.png"),
    width: 4,
    height: 3
  }
].filter((photo) => imageExists(photo.src.replace("/populerproductimage/", "")));

const carouselBanners = [
  {
    src: buildImagePath("2021-12-25T05-12-45.638Zpop-up-banners-vs-retractable-banners-1.jpg")
  },
  {
    src: buildImagePath("2021-12-21T22-23-06.837ZFree-Creative-A4-Flyer-Design-Template-870x489.jpg")
  },
  {
    src: buildImagePath("2021-12-21T22-46-41.432ZFree-Minimal-Modern-Business-Card-Design-1180x664.jpg")
  }
].filter((banner) => imageExists(banner.src.replace("/populerproductimage/", "")));

const admins = [
  {
    username: "admin",
    password: "admin123"
  }
];

module.exports = {
  admins,
  carouselBanners,
  galleryPhotos,
  popularProducts,
  shopProducts
};
