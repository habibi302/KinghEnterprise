const AdminLoginData = require("../models/adminLoginData");

async function getAdminCredentials(req, res, next) {
  try {
    const adminCredentials = await AdminLoginData.findOne({}).lean();
    res.json(adminCredentials || null);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAdminCredentials
};

