import express from "express";
import multer from "multer";
import cloudinary from "../utils/cloudinary.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post("/", protect, upload.single("image"), async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload_stream(
      {
        folder: "ministore",
        resource_type: "image",
      },
      (error, result) => {
        if (error) return res.status(500).json({ message: error.message });
        res.json({ url: result.secure_url, public_id: result.public_id });
      },
    );
    result.end(req.file.buffer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
