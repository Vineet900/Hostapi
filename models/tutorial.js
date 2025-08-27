const mongoose = require("mongoose");

const tutorialSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    content: {
      type: Object, // JSON structure for sections, examples, etc.
      required: true
    },
    category: {
      type: String,
      enum: ["HTML", "CSS", "JavaScript", "Node.js", "MongoDB","HTML5" ,"ReactJS", "Other"],
      default: "Other"
    },
    tags: {
      type: [String],
      default: []
    },
    level: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner"
    },
    published: {
      type: Boolean,
      default: false
    },
    author: {
      type: String,
      default: "Anonymous"
    },
    views: {
      type: Number,
      default: 0
    },
    likes: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Tutorial", tutorialSchema);
