const mongoose = require("mongoose");

const statusSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User",
      required: true,
    },
    image: {
      type: String, 
      required: true,
    },
    caption: {
      type: String,
    },
    createdAt: {
      type: Date,
      default: Date.now,
      expires: 86400, 
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Status", statusSchema);
