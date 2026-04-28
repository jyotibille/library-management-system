const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  status: {
    type: String,
    default: "available"
  },
  publishedYear: Number
}, { timestamps: true });

module.exports = mongoose.model("Book", bookSchema);