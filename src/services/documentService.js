const fs = require("fs");
const path = require("path");
const Document = require("../models/Document");

// TEMP STORAGE FOLDER
const uploadFolder = path.join(__dirname, "../../uploads");

if (!fs.existsSync(uploadFolder)) {
  fs.mkdirSync(uploadFolder, { recursive: true });
}

async function uploadDocument(file, userId) {
  try {
    // Save file locally
    const filePath = path.join(uploadFolder, file.originalname);
    fs.writeFileSync(filePath, file.buffer);

    const extractedText = "Dummy OCR text (Google Vision disabled).";
    const aiSummary = "Dummy AI summary (OpenAI disabled).";

    const doc = new Document({
      userId,
      fileName: file.originalname,
      fileUrl: filePath,
      extractedData: {
        text: extractedText,
        aiSummary,
      },
    });

    await doc.save();

    return doc;
  } catch (err) {
    console.error("Document upload error:", err);
    throw new Error("Unable to upload document");
  }
}

module.exports = { uploadDocument };
