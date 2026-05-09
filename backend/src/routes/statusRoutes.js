const express = require("express");
const router = express.Router();
const multer = require("multer");
const verifyAccessToken = require("../middleware/authMiddleware");
const { addStatus, getStatuses } = require("../controllers/statusController");

// Configure multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const timestamp = Date.now();
    const ext = file.originalname.split(".").pop();
    cb(null, `${req.user._id}-${timestamp}.${ext}`);
  }
});
const upload = multer({ storage });

// Routes
router.post("/add", verifyAccessToken, upload.single("image"), addStatus);
router.get("/all", verifyAccessToken, getStatuses);

module.exports = router;
