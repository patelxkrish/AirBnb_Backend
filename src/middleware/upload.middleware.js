const multer = require("multer");
const { storage } = require("../config/cloudinary");

const ALLOWED_IMAGE_TYPES = /jpeg|jpg|png|webp|gif/;
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

const upload = multer({
  storage,
  limits: { fileSize: MAX_FILE_SIZE_BYTES },
  fileFilter: (req, file, cb) => {
    if (ALLOWED_IMAGE_TYPES.test(file.mimetype)) return cb(null, true);
    cb(new Error("Only image files (jpeg, jpg, png, webp, gif) are allowed"));
  },
});

module.exports = upload;
