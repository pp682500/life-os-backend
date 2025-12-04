const express = require("express");
const auth = require("../middleware/auth");
const Document = require("../models/Document");

const router = express.Router();

router.post("/generate", auth, async (req, res) => {
  try {
    const docs = await Document.find({ userId: req.user.id });

    if (!docs || docs.length === 0) {
      return res.status(404).json({ error: "No documents found" });
    }

    const resume = {
      name: "Generated Resume",
      summary: "Dummy summary because AI is disabled.",
      experience: [],
      skills: [],
      extractedNotes: docs.map(d => ({
        fileName: d.fileName,
        text: d.extractedData.text,
        summary: d.extractedData.aiSummary
      }))
    };

    res.json({ success: true, resume });
  } catch (err) {
    console.error("Resume route error:", err);
    res.status(500).json({ error: "Resume generation failed" });
  }
});

module.exports = router;
