const mongoose = require("mongoose");
const slugify = require("slugify");

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Category name is required"],
      unique: true,
      trim: true,
    },

    description: {
      type: String,
      required: [true, "Category description is required"],
      trim: true,
    },

    slug: {
      type: String,
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

// Generate slug before saving
categorySchema.pre("save", function () {
  this.slug = slugify(this.name, {
    lower: true,
    strict: true,
  });
});

module.exports = mongoose.model("Category", categorySchema);