const express = require("express");
const router  = express.Router();
const jwt     = require("jsonwebtoken");
const User    = require("../models/User");
const upload  = require("../middleware/upload");

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

router.post("/register", upload.single("avatar"), async (req, res) => {
  try {
    const { fullName, email, password, phone, cnic, course, gender, dob, address } = req.body;

    const existing = await User.findOne({ $or: [{ email }, { cnic }] });
    if (existing) {
      return res.status(400).json({
        message: existing.email === email
          ? "Email already registered"
          : "CNIC already registered",
      });
    }

    const avatar = req.file ? `/uploads/${req.file.filename}` : "";
    const user = await User.create({
      fullName, email, password, phone, cnic,
      course, gender, dob, address, avatar
    });

    res.status(201).json({
      message: "Registration successful!",
      token: generateToken(user._id),
      user: {
        id: user._id, fullName: user.fullName,
        email: user.email, course: user.course,
        avatar: user.avatar, role: user.role
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    res.json({
      message: "Login successful!",
      token: generateToken(user._id),
      user: {
        id: user._id, fullName: user.fullName,
        email: user.email, course: user.course,
        avatar: user.avatar, role: user.role
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;