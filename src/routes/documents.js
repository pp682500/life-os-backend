const express = require("express");
const multer = require("multer");
const { uploadDocument } = require("../services/documentService");
const auth = require("../middleware/auth");

const router = express.Router();

// Multer setup for memory storage
const upload = multer({ storage: multer.memoryStorage() });

router.post("/upload", auth, upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const uploaded = await uploadDocument(req.file, req.user.id);
    res.json({ message: "File uploaded", document: uploaded });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ error: "Upload failed" });
  }
});

module.exports = router;
