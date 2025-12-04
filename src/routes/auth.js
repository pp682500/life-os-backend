const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

const { registerUser, loginUser } = require("../services/authService");
const User = require("../models/User");

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const result = await registerUser(name, email, password);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await loginUser(email, password);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET USER DETAILS
router.get("/user/:id", async (req, res) => {
  try {
    const userId = req.params.id;

    // Prevent undefined or empty userId
    if (!userId || userId === "undefined") {
      return res.status(400).json({ error: "Invalid or missing user ID" });
    }

    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    const user = await User.findById(userId).select("-passwordHash");

    if (!user) return res.status(404).json({ error: "User not found" });

    res.json({ user });

  } catch (err) {
    console.error("Get user error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
