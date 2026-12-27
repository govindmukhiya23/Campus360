const express = require("express");
const {
  getNoticeController,
  addNoticeController,
  updateNoticeController,
  deleteNoticeController,
} = require("../controllers/notice.controller");
const auth = require("../middlewares/auth.middleware");
const staffOnly = require("../middlewares/staff-only.middleware");
const router = express.Router();

router.get("/", auth, getNoticeController);
router.post("/", auth, staffOnly, addNoticeController);
router.put("/:id", auth, staffOnly, updateNoticeController);
router.delete("/:id", auth, staffOnly, deleteNoticeController);

module.exports = router;
