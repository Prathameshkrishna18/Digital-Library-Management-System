import { useEffect, useState } from "react";

import axios from "axios";

import { motion } from "framer-motion";

function BookList({ search }) {

  const [books, setBooks] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchBooks();
  }, []);

  /* FETCH BOOKS */

  const fetchBooks = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/books",
        {
          headers: {
            Authorization: token
          }
        }
      );

      setBooks(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  /* DELETE BOOK */

  const deleteBook = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/api/books/${id}`,
        {
          headers: {
            Authorization: token
          }
        }
      );

      fetchBooks();

    } catch (error) {

      console.log(error);

    }

  };

  /* ISSUE / RETURN */

  const toggleAvailability = async (book) => {

    try {

      await axios.put(
        `http://localhost:5000/api/books/${book._id}`,
        {
          available: !book.available
        },
        {
          headers: {
            Authorization: token
          }
        }
      );

      fetchBooks();

    } catch (error) {

      console.log(error);

    }

  };

  /* SEARCH FILTER */

  const filteredBooks = books.filter((book) =>
    book.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (

    <div className="books-container">

      <h1 className="books-heading">
        Explore Books
      </h1>

      <div className="books-grid">

        {filteredBooks.length === 0 ? (

          <p>No Books Found</p>

        ) : (

          filteredBooks.map((book, index) => (

            <motion.div
              className="modern-book-card"
              key={book._id}
              initial={{
                opacity: 0,
                y: 50
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1
              }}
            >

              {/* IMAGE */}

              <img
                src={book.image}
                alt={book.title}
                className="book-image"
              />

              {/* CONTENT */}

              <div className="book-content">

                <h2>{book.title}</h2>

                <p>
                  <strong>Author:</strong>
                  {" "}
                  {book.author}
                </p>

                <p>
                  <strong>Category:</strong>
                  {" "}
                  {book.category}
                </p>

                <p
                  className={
                    book.available
                      ? "available"
                      : "issued"
                  }
                >
                  {book.available
                    ? "Available"
                    : "Issued"}
                </p>

                {/* BUTTONS */}

                <div className="book-buttons">

                  <button
                    className="issue-btn"
                    onClick={() =>
                      toggleAvailability(book)
                    }
                  >
                    {book.available
                      ? "Issue Book"
                      : "Return Book"}
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteBook(book._id)
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>

            </motion.div>

          ))

        )}

      </div>

    </div>

  );
}

export default BookList;