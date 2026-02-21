const cloudinary = require("cloudinary").v2;
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");



const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => ({
    folder: req.baseUrl.includes("movies") ? "movies" : "actors",
    allowed_formats: ["jpg", "jpeg", "png", "webp"]
  }),
});

const upload = multer({ storage });
module.exports = upload;