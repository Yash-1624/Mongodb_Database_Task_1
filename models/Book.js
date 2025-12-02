const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    author: {
        type: String,
        default: "Unknown"
    },

    isbn: {
        type: String
    },

    genre: {
        type: String
    },

    price: {
        type: Number,
        default: 0
    },

    publishedDate: {
        type: Date
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

// Export Model
module.exports = mongoose.model("Book", bookSchema);
