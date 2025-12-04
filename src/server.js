require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const listEndpoints = require("express-list-endpoints");   // <-- ADD THIS

const authRoutes = require("./routes/auth");
const documentRoutes = require("./routes/documents");
const resumeRoutes = require("./routes/resume");

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/resume", resumeRoutes);

app.get("/", (req, res) => {
  res.send("Life OS Backend Running...");
});

// ------------------ IMPORTANT ------------------
console.log("Loaded routes:");
console.log(listEndpoints(app));
// -----------------------------------------------

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
