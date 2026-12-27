const express = require("express");
const router = express.Router();
const upload = require("../middlewares/multer.middleware");
const auth = require("../middlewares/auth.middleware");
const staffOnly = require("../middlewares/staff-only.middleware");
const {
  getMaterialsController,
  addMaterialController,
  updateMaterialController,
  deleteMaterialController,
} = require("../controllers/material.controller");

router.get("/", auth, getMaterialsController);
router.post("/", auth, staffOnly, upload.single("file"), addMaterialController);
router.put("/:id", auth, staffOnly, upload.single("file"), updateMaterialController);
router.delete("/:id", auth, staffOnly, deleteMaterialController);

module.exports = router;
