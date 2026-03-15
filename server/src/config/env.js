const path = require("path");
const dotenv = require("dotenv");

dotenv.config();

const rootDir = path.resolve(__dirname, "../..");

module.exports = {
  rootDir,
  port: Number(process.env.PORT || 3001),
  mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/KinghEnterPrise",
  clientOrigin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  uploadsDir: path.join(rootDir, "populerproductimage"),
  uploadsRoute: "/populerproductimage"
};

