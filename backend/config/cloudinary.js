const { v2: cloudinary } = require("cloudinary");
const { CloudinaryStorage } = require("multer-storage-cloudinary");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "bhandhavya_profiles",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
    resource_type: "auto",
    transformation: [{ quality: "auto", fetch_format: "auto" }], // ✅ compress + auto-convert if needed
  },
});

module.exports = { cloudinary, storage };
