const express = require("express");
const cors = require("cors");
const methodOverride = require("method-override");
const connectDB = require("./config/db");
const bookRoutes = require("./routes/bookRoutes");
const Book = require("./models/Book");

const app = express();

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());
app.use(methodOverride("_method"));
app.use(express.static("public"));

// view engine
app.set("view engine", "ejs");
app.set("views", "./views");

connectDB();

app.get("/", (req, res) => {
    res.redirect("/ui");
});

// List view (UI) - fetch books from DB and render index.ejs
// Supports search via query params: q (title keyword), author, genre
app.get("/ui", async (req, res) => {
    try {
        const { q, author, genre } = req.query;
        const filter = {};

        if (q && q.trim() !== "") {
            // search title (partial, case-insensitive)
            filter.title = new RegExp(q.trim(), "i");
        }

        if (author && author.trim() !== "") {
            filter.author = new RegExp(author.trim(), "i");
        }

        if (genre && genre.trim() !== "") {
            filter.genre = new RegExp(genre.trim(), "i");
        }

        const books = await Book.find(filter).sort({ createdAt: -1 });

        // Pass the query values back so inputs stay filled
        res.render("index", { books, q: q || "", author: author || "", genre: genre || "" });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
});

// Create form
app.get("/ui/create", (req, res) => {
    res.render("create");
});

// Edit form
app.get("/ui/edit/:id", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) return res.status(404).send("Book not found");
        res.render("edit", { book });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
});

// API routes
app.use("/book", bookRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is Running On Port ${PORT}...`);
});
