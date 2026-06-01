import { useState } from "react";
import axios from "axios";

function AddBook() {

  const [book, setBook] = useState({
    title: "",
    author: "",
    category: "",
    image: ""
  });

  const token = localStorage.getItem("token");

  const handleChange = (e) => {

    setBook({
      ...book,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/books",
        book,
        {
          headers: {
            Authorization: token
          }
        }
      );

      alert("Book Added Successfully");

      setBook({
        title: "",
        author: "",
        category: "",
        image: ""
      });

    } catch (error) {

      console.log(error);

      alert("Failed To Add Book");

    }

  };

  return (

    <div className="container">

      <form
        onSubmit={handleSubmit}
        className="glass-form"
      >

        <h2>Add New Book</h2>

        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={book.title}
          onChange={handleChange}
        />

        <input
          type="text"
          name="author"
          placeholder="Author Name"
          value={book.author}
          onChange={handleChange}
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={book.category}
          onChange={handleChange}
        />

        <input
          type="text"
          name="image"
          placeholder="Book Image URL"
          value={book.image}
          onChange={handleChange}
        />

        <button type="submit">
          Add Book
        </button>

      </form>

    </div>

  );
}

export default AddBook;