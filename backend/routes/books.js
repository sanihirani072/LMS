const express = require('express');
const Book = require('../models/Book');
const { authenticate, isAdmin } = require('../middleware/auth');

const router = express.Router();

// Get all books
router.get('/', authenticate, async (req, res) => {
  try {
    const books = await Book.find().populate('category');
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get book by ID
router.get('/:id', authenticate, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate('category');
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create book (admin only)
router.post('/', authenticate, isAdmin, async (req, res) => {
  try {
    const { title, author, category, isbn, available } = req.body;
    const book = new Book({ title, author, category, isbn, available });
    await book.save();
    res.status(201).json({ message: 'Book created successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update book (admin only)
router.put('/:id', authenticate, isAdmin, async (req, res) => {
  try {
    const { title, author, category, isbn, available } = req.body;
    const book = await Book.findByIdAndUpdate(req.params.id, { title, author, category, isbn, available }, { new: true });
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json({ message: 'Book updated successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete book (admin only)
router.delete('/:id', authenticate, isAdmin, async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;