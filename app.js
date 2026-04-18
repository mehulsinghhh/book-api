const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Book = require('./models/Book');

require('dns').setDefaultResultOrder('ipv4first');

mongoose.connect(
  'mongodb://mehul:1234@ac-yuffcao-shard-00-00.ivuvdtk.mongodb.net:27017,ac-yuffcao-shard-00-01.ivuvdtk.mongodb.net:27017,ac-yuffcao-shard-00-02.ivuvdtk.mongodb.net:27017/booksDB?ssl=true&replicaSet=atlas-e81xwk-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0'
)
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

const app = express();

app.use(cors());  
app.use(express.json());

app.get('/books', async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

app.get('/books/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json(book);
  } catch {
    res.status(400).json({ error: "Invalid ID" });
  }
});

app.post('/books', async (req, res) => {
  if (!req.body.title) {
    return res.status(400).json({ error: "Title required" });
  }

  const book = new Book({ title: req.body.title });
  await book.save();

  res.status(201).json(book);
});

app.put('/books/:id', async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { title: req.body.title },
      { new: true }
    );

    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json(book);

  } catch (err) {
    res.status(400).json({ error: "Invalid ID" });
  }
});

app.delete('/books/:id', async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);

  if (!book) {
    return res.status(404).json({ error: "Not found" });
  }

  res.json({ message: "Deleted" });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


