 const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ["superadmin", "admin", "user"],
    default: "user"
  },
  organization: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Organization"
  }
});

module.exports = mongoose.model("User", userSchema);