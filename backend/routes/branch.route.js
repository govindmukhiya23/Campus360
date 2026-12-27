const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");
const adminOnly = require("../middlewares/admin-only.middleware");
const {
  getBranchController,
  addBranchController,
  updateBranchController,
  deleteBranchController,
} = require("../controllers/branch.controller");

router.get("/", getBranchController);
router.post("/", auth, adminOnly, addBranchController);
router.patch("/:id", auth, adminOnly, updateBranchController);
router.delete("/:id", auth, adminOnly, deleteBranchController);

module.exports = router;
