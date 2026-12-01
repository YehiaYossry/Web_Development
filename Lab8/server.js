const express = require('express');
const books = require('./books');

const app = express();
app.use(express.json());

app.get('/books', (req, res) => {
    res.json(books);
});

app.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id == req.params.id);
    if (!book) {
        return res.status(404).json({ message: 'Not found' });
    }
    res.json(book);
});

app.post('/books', (req, res) => {
    if (!req.body.title || !req.body.author) {
        return res.status(400).json({ message: 'title and author are required' });
    }
    const book = {
        id: books.length + 1,
        title: req.body.title,
        author: req.body.author
    };
    books.push(book);
    res.status(201).json(book);
});

app.delete('/books/:id', (req, res) => {
    const index = books.findIndex(b => b.id == req.params.id);
    if (index === -1) {
        return res.status(404).json({ message: 'Not found' });
    }
    books.splice(index, 1);
    res.json({ message: 'Deleted' });
});

app.listen(5000);