const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json()); 

let books = [
    { id: 1, title: "Atomic Habits", author: "James Clear" },
    { id: 2, title: "The Alchemist", author: "Paulo Coelho" }
];


app.get('/books', (req, res) => {
    res.status(200).json(books);
});

app.get('/', (req, res) => {
    res.send('Welcome to the Book Manager API. Use /books endpoint.');
});


app.post('/books', (req, res) => {
    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(400).json({ error: "Title and author are required." });
    }

    const newBook = {
        id: books.length + 1,
        title,
        author
    };

    books.push(newBook);
    res.status(201).json(newBook);
});

app.put('/books/:id', (req, res) => {
    const { id } = req.params;
    const { title, author } = req.body;

    const book = books.find(b => b.id === parseInt(id));

    if (!book) {
        return res.status(404).json({ error: "Book not found." });
    }

    if (title) book.title = title;
    if (author) book.author = author;

    res.status(200).json(book);
});

app.delete('/books/:id', (req, res) => {
    const { id } = req.params;
    const bookIndex = books.findIndex(b => b.id === parseInt(id));

    if (bookIndex === -1) {
        return res.status(404).json({ error: "Book not found." });
    }

    const removedBook = books.splice(bookIndex, 1);
    res.status(200).json(removedBook[0]);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
