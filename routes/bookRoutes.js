const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

// CREATE: Add a new book
router.post("/", async (req, res) => {
    try {
        const { title, author, ISBN, publishedYear, availability } = req.body;

        if (!title || !author || !ISBN || !publishedYear) {
            return res.status(400).json({ message: "Please provide all required fields." });
        }

        const book = await Book.create({
            title,
            author,
            ISBN,
            publishedYear,
            availability
        });

        res.status(201).json(book);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: "ISBN already exists." });
        }
        res.status(400).json({ message: error.message });
    }
});

// READ: Get all books
router.get("/", async (req, res) => {
    try {
        const books = await Book.find();
        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// READ: Get one book by ID
router.get("/:id", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({ message: "Book not found." });
        }

        res.status(200).json(book);
    } catch (error) {
        res.status(400).json({ message: "Invalid book ID." });
    }
});

// UPDATE: Update a book
router.put("/:id", async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!book) {
            return res.status(404).json({ message: "Book not found." });
        }

        res.status(200).json(book);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE: Delete a book
router.delete("/:id", async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) {
            return res.status(404).json({ message: "Book not found." });
        }

        res.status(200).json({ message: "Book deleted successfully." });
    } catch (error) {
        res.status(400).json({ message: "Invalid book ID." });
    }
});

module.exports = router;