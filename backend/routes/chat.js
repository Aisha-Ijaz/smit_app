const express = require("express");
const router  = express.Router();
const { protect } = require("../middleware/auth");
const Message = require("../models/Message");

router.get("/history", protect, async (req, res) => {
  try {
    const messages = await Message.find({ room: "general" })
      .sort("-createdAt").limit(50);
    res.json({ messages: messages.reverse() });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/save", protect, async (req, res) => {
  try {
    const { text } = req.body;
    const msg = await Message.create({
      sender: req.user._id,
      senderName: req.user.fullName,
      senderAvatar: req.user.avatar,
      text,
      room: "general",
    });
    res.status(201).json({ message: msg });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;