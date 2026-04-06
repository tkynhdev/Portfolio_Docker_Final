const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    techStack: [{ type: String, trim: true }],
    githubLink: { type: String, default: "" },
    demoLink: { type: String, default: "" },
    image: { type: String, default: "" },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Text index for search
projectSchema.index({ title: "text", description: "text", techStack: "text" });

module.exports = mongoose.model("Project", projectSchema);
