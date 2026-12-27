// Node 25+ removed buffer.SlowBuffer; shim it for jsonwebtoken's buffer-equal-constant-time dependency
const buffer = require("buffer");
if (!buffer.SlowBuffer) buffer.SlowBuffer = Buffer;

const connectToMongo = require("./Database/db");
const express = require("express");
const app = express();
const path = require("path");
connectToMongo();
const port = process.env.PORT || 4000;
var cors = require("cors");

app.use(
  cors({
    origin: process.env.FRONTEND_API_LINK || true,
  })
);

app.use(express.json()); //to convert request data to json

app.use(async (req, res, next) => {
  await connectToMongo();
  next();
});

app.get("/", (req, res) => {
  res.send("Hello 👋 I am Working Fine 🚀");
});

if (process.env.VERCEL) {
  app.use("/media", express.static("/tmp/media"));
}
app.use("/media", express.static(path.join(__dirname, "media")));

app.use("/api/admin", require("./routes/details/admin-details.route"));
app.use("/api/faculty", require("./routes/details/faculty-details.route"));
app.use("/api/student", require("./routes/details/student-details.route"));

app.use("/api/branch", require("./routes/branch.route"));
app.use("/api/subject", require("./routes/subject.route"));
app.use("/api/notice", require("./routes/notice.route"));
app.use("/api/timetable", require("./routes/timetable.route"));
app.use("/api/material", require("./routes/material.route"));
app.use("/api/exam", require("./routes/exam.route"));
app.use("/api/marks", require("./routes/marks.route"));
app.use("/api/attendance", require("./routes/attendance.route"));
app.use("/api/feedback", require("./routes/feedback.route"));
app.use("/api/feedback-form", require("./routes/feedback-form.route"));

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server Listening On http://localhost:${port}`);
  });
}

module.exports = app;
