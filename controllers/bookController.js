const Book = require("../models/Book");

exports.createBook = async (req, res) => {
  try {
    const book = new Book(req.body);
    const result = await book.save();
    // If request came from form (browser), redirect back to UI list
    if (req.headers.accept && req.headers.accept.includes("text/html")) {
      return res.redirect("/ui");
    }
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: "Failed to create book" });
  }
};

exports.getBooks = async (req, res) => {
  try {
    const filter = {};
    // Support optional query params: author or genre or title
    if (req.query.author) filter.author = req.query.author;
    if (req.query.genre) filter.genre = req.query.genre;
    if (req.query.title) filter.title = new RegExp(req.query.title, "i");

    const books = await Book.find(filter).sort({ createdAt: -1 });
    // If request from UI route expects HTML, render is done in server UI route.
    res.json(books);
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: "Failed to get books" });
  }
};

exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).send({ error: "Book not found" });
    res.json(book);
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: "Failed to get book" });
  }
};

exports.updateBook = async (req, res) => {
  try {
    const updated = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).send({ error: "Book not found" });

    // If browser form -> redirect
    if (req.headers.accept && req.headers.accept.includes("text/html")) {
      return res.redirect("/ui");
    }

    res.json({ message: "Book updated", updated });
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: "Failed to update book" });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const deleted = await Book.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).send({ error: "Book not found" });

    // If browser form -> redirect
    if (req.headers.accept && req.headers.accept.includes("text/html")) {
      return res.redirect("/ui");
    }

    res.json({ message: "Book deleted", deleted });
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: "Failed to delete book" });
  }
};
