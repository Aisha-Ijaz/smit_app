const express = require("express");
const router  = express.Router();
const { protect } = require("../middleware/auth");
const upload  = require("../middleware/upload");
const User    = require("../models/User");

router.get("/profile", protect, async (req, res) => {
  res.json({ user: req.user });
});

router.put("/profile", protect, upload.single("avatar"), async (req, res) => {
  try {
    const updates = { ...req.body };
    if (req.file) updates.avatar = `/uploads/${req.file.filename}`;
    delete updates.password;
    delete updates.email;
    const user = await User.findByIdAndUpdate(
      req.user._id, updates,
      { new: true, runValidators: true }
    ).select("-password");
    res.json({ message: "Profile updated", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/all", protect, async (req, res) => {
  try {
    const users = await User.find().select("-password").sort("-createdAt");
    res.json({ users, total: users.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;