const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    sender:       { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    senderName:   { type: String, required: true },
    senderAvatar: { type: String, default: "" },
    text:         { type: String, required: true },
    room:         { type: String, default: "general" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Message", messageSchema);