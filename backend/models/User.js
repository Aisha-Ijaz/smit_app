const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email:    { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 6 },
    phone:    { type: String, required: true },
    cnic:     { type: String, required: true, unique: true },
    course: {
      type: String,
      required: true,
      enum: [
        "Web & Mobile App Development",
        "Artificial Intelligence",
        "Graphic Design",
        "Cybersecurity",
        "Cloud Computing",
        "Data Science",
      ],
    },
    gender:  { type: String, enum: ["Male", "Female", "Other"] },
    dob:     { type: Date },
    address: { type: String },
    avatar:  { type: String, default: "" },
    role:    { type: String, enum: ["student", "admin"], default: "student" },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("User", userSchema);