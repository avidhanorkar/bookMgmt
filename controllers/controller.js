const bookModel = require("../models/bookModel");

const getBook = async (req, res) => {
    try {
        const books = await bookModel.find();

        if (books.length === 0) {
            return res.status(404).json({
                msg: "No Books Found"
            })
        }

        return res.status(200).json({
            msg: "Books Found",
            data: books
        })
    } catch (error) {
        return res.status(500).json({
            msg: "Internal Server Error",
            error: error.message
        })
    }
}

const getBookById = async (req, res) => {
    try {
        const { id } = req.params;

        const book = await bookModel.findById(id);

        if (!book) {
            return res.status(404).json({
                msg: "Book Not Found"
            })
        }

        return res.status(200).json({
            msg: "Book Found",
            data: book
        })
    } catch (error) {
        return res.status(500).json({
            msg: "Internal Server Error",
            error: error.message
        })
    }
}

const addBook = async (req, res) => {
    try {
        const { name, author, price } = req.body;

        if (!name || !author || !price) {
            return res.status(400).json({
                msg: "Bad Request"
            })
        }

        const newBook = new bookModel({
            name, author, price
        });

        await newBook.save();

        return res.status(201).json({
            msg: "Book Added Successfully",
            data: newBook
        })
    } catch (error) {
        return res.status(500).json({
            msg: "Internal Server Error",
            error: error.message
        })
    }
}

const updateBook = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, author, price } = req.body;

        const book = await bookModel.findById(id);

        if (!book) {
            return res.status(404).json({
                msg: "Book Not Found"
            })
        }

        book.name = name || book.name;
        book.author = author || book.author;
        book.price = price || book.price;

        await book.save();

        return res.status(200).json({
            msg: "Book Updated Successfully"
        })
    } catch (error) {
        return res.status(500).json({
            msg: "Internal Server Error",
            error: error.message
        })
    }
}

const deleteBook = async (req, res) => {
    try {
        const { id } = req.params;

        const book = await bookModel.findByIdAndDelete(id);

        if (!book) {
            return res.status(404).json({
                msg: "Book Not Found"
            })
        }

        return res.status(200).json({
            msg: "Book Deleted Successfully"
        })
    } catch (error) {
        return res.status(500).json({
            msg: "Internal Server Error",
            error: error.message
        })
    }
}

module.exports = {
    getBook, getBookById, addBook, updateBook, deleteBook
}
