const express = require("express");
const auth = require("../middleware/auth");
const Document = require("../models/Document");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const router = express.Router();

// Gemini GenAI setup
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

router.post("/generate", auth, async (req, res) => {
  try {
    const docs = await Document.find({ userId: req.user.id });

    if (!docs || docs.length === 0) {
      return res.status(404).json({ error: "No documents found" });
    }

    // Combine OCR text from all documents
    const combinedText = docs.map((d) => d.extractedData.text).join("\n\n");

    // AI prompt
    const prompt = `
    You are an expert resume writer. Based on the following extracted text,
    generate a clean, professional resume summary (4–5 lines).
    Do NOT add fake information.

    Extracted content:
    ${combinedText}
    `;

    // Call Gemini
    const aiResponse = await model.generateContent(prompt);
    const summary = aiResponse.response.text();

    // Final output JSON
    const resume = {
      name: "AI Resume",
      summary,
      extractedNotes: docs.map((d) => ({
        fileName: d.fileName,
        text: d.extractedData.text
      }))
    };

    res.json({ success: true, resume });

  } catch (err) {
    console.error("AI Resume Error:", err);
    res.status(500).json({ error: "AI resume generation failed" });
  }
});

module.exports = router;
