const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Book title is required"],
            trim: true,
            minlength: [2, "Book title must contain at least 2 characters"]
        },

        author: {
            type: String,
            required: [true, "Author name is required"],
            trim: true,
            minlength: [2, "Author name must contain at least 2 characters"]
        },

        isbn: {
            type: String,
            required: [true, "ISBN is required"],
            unique: true,
            trim: true
        },

        category: {
            type: String,
            required: [true, "Category is required"],
            trim: true
        },

        publishedYear: {
            type: Number,
            required: [true, "Published year is required"],
            min: [1000, "Invalid published year"],
            max: [new Date().getFullYear(), "Published year cannot be in the future"]
        },

        quantity: {
            type: Number,
            required: [true, "Quantity is required"],
            min: [0, "Quantity cannot be negative"]
        },

        availableQuantity: {
            type: Number,
            required: [true, "Available quantity is required"],
            min: [0, "Available quantity cannot be negative"]
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Book", bookSchema);