// Builds the Express app and exports it. server.js starts it,
// and the tests import it without opening a port.
const express = require('express');
const mongoose = require('mongoose');
const Book = require('./models/Book');

const app = express();
app.use(express.json());

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.get('/books', async (req, res) => {
    res.json(await Book.find());
});

app.get('/books/:id', async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: 'Invalid id' });
    }
    const book = await Book.findById(req.params.id);
    if (!book) {
        return res.status(404).json({ message: 'Not found' });
    }
    res.json(book);
});

app.post('/books', async (req, res) => {
    const { title, author } = req.body || {};
    if (typeof title !== 'string' || typeof author !== 'string' || !title || !author) {
        return res.status(400).json({ message: 'title and author are required' });
    }
    res.status(201).json(await Book.create({ title, author }));
});

app.delete('/books/:title', async (req, res) => {
    const result = await Book.deleteOne({ title: req.params.title });
    if (result.deletedCount === 0) {
        return res.status(404).json({ message: 'Book not found' });
    }
    res.json({ message: 'Book deleted successfully' });
});

// Express 5 sends rejected async handlers here
app.use((err, req, res, next) => {
    if (err.status && err.status < 500) {
        return res.status(err.status).json({ message: err.message });
    }
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
});

module.exports = app;
