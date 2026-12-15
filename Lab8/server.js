const express = require('express');
const books = require('./books');
const mongoose = require('mongoose');
 
const uri="mongodb+srv://yehiayossry11_db_user:ajyXS6C2jKjvzmnT@cluster0.lyfdh07.mongodb.net/"

const databaseConnect = async () => {
    try {
        await mongoose.connect(uri);
        console.log('Database connected');
    } catch (error) {
        console.error('Database connection error:', error);
    }
};

const BookSchema = new mongoose.Schema({
    title: String,
    author: String
});

const Book = mongoose.model('Book', BookSchema);

const app = express();
app.use(express.json());

app.get('/books', (req, res) => {
    Book.find()
        .then(books => res.json(books))
        .catch(error => {
            console.error('Error fetching books:', error);
            res.status(500).json({ message: 'Internal server error' });
        });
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

app.delete('/deleteOne/:title', async(req, res) => {
const filtername = req.params.title;
const result = await Book.deleteOne({ title: filtername });
if (result.deletedCount === 0) {
    return res.status(404).json({ message: 'Book not found' });
}
res.json({ message: 'Book deleted successfully', result });
});
databaseConnect();
app.listen(5000);