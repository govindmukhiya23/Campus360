const AdminDetails = require("../models/details/admin-details.model");
const FacultyDetails = require("../models/details/faculty-details.model");
const ApiResponse = require("../utils/ApiResponse");

const staffOnly = async (req, res, next) => {
  try {
    const [admin, faculty] = await Promise.all([
      AdminDetails.findById(req.userId).select("_id"),
      FacultyDetails.findById(req.userId).select("_id"),
    ]);

    if (!admin && !faculty) {
      return ApiResponse.forbidden("Access denied. Staff only.").send(res);
    }

    next();
  } catch (error) {
    console.error("Staff Check Error:", error);
    return ApiResponse.internalServerError().send(res);
  }
};

module.exports = staffOnly;
