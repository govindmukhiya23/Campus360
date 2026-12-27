const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");
const staffOnly = require("../middlewares/staff-only.middleware");
const {
  markAttendanceController,
  getAttendanceBySubjectController,
  getStudentAttendanceController,
  getMyAttendanceController,
  getAttendanceReportController,
  deleteAttendanceController,
} = require("../controllers/attendance.controller");

// Faculty Routes
router.post("/mark", authMiddleware, staffOnly, markAttendanceController);
router.get("/subject", authMiddleware, staffOnly, getAttendanceBySubjectController);

// Student Routes
router.get("/my-attendance", authMiddleware, getMyAttendanceController);

// Admin/Faculty Routes
router.get("/student/:studentId", authMiddleware, staffOnly, getStudentAttendanceController);
router.get("/report", authMiddleware, staffOnly, getAttendanceReportController);
router.delete("/:id", authMiddleware, staffOnly, deleteAttendanceController);

module.exports = router;
