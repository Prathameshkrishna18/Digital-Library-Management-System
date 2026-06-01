const Book = require("../models/Book");

/* GET BOOKS */

const getBooks = async (req, res) => {

  try {

    const books =
      await Book.find();

    res.json(books);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

/* ADD BOOK */

const addBook = async (req, res) => {

  try {

    const {
      title,
      author,
      category,
      image,
      price,
      stock
    } = req.body;

    const book =
      await Book.create({

        title,

        author,

        category,

        image,

        price,

        stock

      });

    res.json(book);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

/* DELETE BOOK */

const deleteBook = async (req, res) => {

  try {

    await Book.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Book Deleted"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

module.exports = {

  getBooks,

  addBook,

  deleteBook

};