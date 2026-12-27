const express = require("express");
const {
  getAllExamsController,
  addExamController,
  updateExamController,
  deleteExamController,
} = require("../controllers/exam.controller");
const auth = require("../middlewares/auth.middleware");
const staffOnly = require("../middlewares/staff-only.middleware");
const router = express.Router();
const upload = require("../middlewares/multer.middleware");

router.get("/", auth, getAllExamsController);
router.post("/", auth, staffOnly, upload.single("file"), addExamController);
router.patch("/:id", auth, staffOnly, upload.single("file"), updateExamController);
router.delete("/:id", auth, staffOnly, deleteExamController);

module.exports = router;
