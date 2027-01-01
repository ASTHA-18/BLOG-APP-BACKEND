const mongoose = require("mongoose");

const ldSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
    blog: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "blog",
      required: true,
    },
    type: {
      type: Number,
      enum: [1, -1], // 1 = like, -1 = dislike
      required: false,
    },
  },
  { timestamps: true }
);

ldSchema.index({ user: 1, blog: 1 }, { unique: true });

module.exports = mongoose.model("LikeDislike", ldSchema);