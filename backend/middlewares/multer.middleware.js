const fs = require("fs");
const multer = require("multer");
const path = require("path");

// Vercel serverless only allows writes under /tmp; use ./media locally
const mediaDir = process.env.VERCEL ? "/tmp/media" : "./media";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    fs.mkdirSync(mediaDir, { recursive: true });
    cb(null, mediaDir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

module.exports = upload;
