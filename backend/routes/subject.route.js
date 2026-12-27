const express = require("express");
const {
  getSubjectController,
  addSubjectController,
  deleteSubjectController,
  updateSubjectController,
} = require("../controllers/subject.controller");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");
const adminOnly = require("../middlewares/admin-only.middleware");
router.get("/", auth, getSubjectController);
router.post("/", auth, adminOnly, addSubjectController);
router.delete("/:id", auth, adminOnly, deleteSubjectController);
router.put("/:id", auth, adminOnly, updateSubjectController);

module.exports = router;
