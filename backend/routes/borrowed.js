const express = require('express');
const BorrowedBook = require('../models/BorrowedBook');
const Book = require('../models/Book');
const { authenticate, isAdmin } = require('../middleware/auth');

const router = express.Router();

// Get all borrowed books (admin only)
router.get('/', authenticate, isAdmin, async (req, res) => {
  try {
    const borrowedBooks = await BorrowedBook.find().populate('user').populate('book');
    res.json(borrowedBooks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get borrowed books for current user
router.get('/my', authenticate, async (req, res) => {
  try {
    const borrowedBooks = await BorrowedBook.find({ user: req.user._id }).populate('book');
    res.json(borrowedBooks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Assign book to user (admin only)
router.post('/', authenticate, isAdmin, async (req, res) => {
  try {
    const { userId, bookId } = req.body;
    const book = await Book.findById(bookId);
    if (!book || !book.available) {
      return res.status(400).json({ message: 'Book not available' });
    }
    const borrowedBook = new BorrowedBook({ user: userId, book: bookId });
    await borrowedBook.save();
    book.available = false;
    await book.save();
    res.status(201).json({ message: 'Book assigned successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Return book (admin only)
router.put('/:id/return', authenticate, isAdmin, async (req, res) => {
  try {
    const borrowedBook = await BorrowedBook.findById(req.params.id).populate('book');
    if (!borrowedBook) {
      return res.status(404).json({ message: 'Borrowed book not found' });
    }
    borrowedBook.returnDate = new Date();
    borrowedBook.status = 'returned';
    await borrowedBook.save();
    borrowedBook.book.available = true;
    await borrowedBook.book.save();
    res.json({ message: 'Book returned successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
