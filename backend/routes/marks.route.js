const express = require("express");
const {
  getMarksController,
  addMarksController,
  deleteMarksController,
  addBulkMarksController,
  getStudentsWithMarksController,
  getStudentMarksController,
} = require("../controllers/marks.controller");
const auth = require("../middlewares/auth.middleware");
const staffOnly = require("../middlewares/staff-only.middleware");
const router = express.Router();

router.get("/", auth, getMarksController);
router.get("/students", auth, staffOnly, getStudentsWithMarksController);
router.get("/student", auth, getStudentMarksController);
router.post("/", auth, staffOnly, addMarksController);
router.post("/bulk", auth, staffOnly, addBulkMarksController);
router.delete("/:id", auth, staffOnly, deleteMarksController);

module.exports = router;
