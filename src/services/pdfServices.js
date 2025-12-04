const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

function generateResumePDF(resumeData, userId) {
  return new Promise((resolve, reject) => {
    const outputDir = path.join(__dirname, "..", "..", "generated");
    if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir);

    const filePath = path.join(outputDir, `resume_${userId}.pdf`);

    const doc = new PDFDocument({ margin: 40 });
    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);

    // HEADER
    doc.fontSize(22).text(resumeData.name || "Resume", { underline: true });
    doc.moveDown(1);

    // SUMMARY
    doc.fontSize(16).text("Summary", { underline: true });
    doc.fontSize(12).text(resumeData.summary || "No summary available");
    doc.moveDown();

    // SKILLS
    doc.fontSize(16).text("Skills", { underline: true });
    doc.fontSize(12).text(resumeData.skills?.join(", ") || "N/A");
    doc.moveDown();

    // EXPERIENCE
    doc.fontSize(16).text("Experience", { underline: true });
    if (resumeData.experience?.length) {
      resumeData.experience.forEach((exp) => {
        doc.fontSize(12).text(`• ${exp}`);
      });
    } else {
      doc.fontSize(12).text("No experience added.");
    }
    doc.moveDown();

    // OCR NOTES
    doc.fontSize(16).text("Extracted Notes", { underline: true });
    resumeData.extractedNotes.forEach((note, i) => {
      doc.moveDown(0.5);
      doc.fontSize(12).text(`File: ${note.fileName || "Document " + (i + 1)}`);
      doc.fontSize(10).text(note.text || "No OCR text available.");
    });

    doc.end();

    stream.on("finish", () => resolve(filePath));
    stream.on("error", reject);
  });
}

module.exports = { generateResumePDF };
