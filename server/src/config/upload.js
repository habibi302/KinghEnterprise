const multer = require("multer");
const path = require("path");
const { uploadsDir } = require("./env");

const storage = multer.diskStorage({
  destination(req, file, callback) {
    callback(null, uploadsDir);
  },
  filename(req, file, callback) {
    const sanitizedOriginalName = file.originalname.replace(/\s+/g, "-");
    callback(null, `${new Date().toISOString().replace(/:/g, "-")}-${sanitizedOriginalName}`);
  }
});

const fileFilter = (req, file, callback) => {
  if (["image/jpeg", "image/png", "image/jpg", "image/webp"].includes(file.mimetype)) {
    callback(null, true);
    return;
  }

  callback(null, false);
};

const upload = multer({
  storage,
  limits: {
    fileSize: 1024 * 1024 * 5
  },
  fileFilter
});

module.exports = upload;

