const mongoose = require("mongoose");

const DocumentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    originalName: String,
    s3Key: String,
    type: String,
    extractedData: Object,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Document", DocumentSchema);
