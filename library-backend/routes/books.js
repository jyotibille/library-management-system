const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

const auth = require("../middleware/auth");
const role = require("../middleware/role");

// GET all books (logged-in users)
router.get("/", auth, async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// ADD book (admin only)
router.post("/", auth, role("admin"), async (req, res) => {
  const book = new Book(req.body);
  await book.save();
  res.json(book);
});

// UPDATE book (admin only)
router.put("/:id", auth, role("admin"), async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(book);
});

// DELETE book (admin only)
router.delete("/:id", auth, role("admin"), async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// BORROW / RETURN
router.patch("/:id/status", auth, async (req, res) => {
  const book = await Book.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(book);
});

module.exports = router;