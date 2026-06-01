import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  FaUserCircle,
  FaSignOutAlt,
  FaBook
} from "react-icons/fa";

function AdminDashboard() {

  const navigate = useNavigate();

  const [books, setBooks] = useState([]);

  const [showMenu, setShowMenu] =
    useState(false);

  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    image: "",
    price: "",
    stock: ""
  });

  const adminName =
    localStorage.getItem("name");

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/books"
      );

      setBooks(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]:
        e.target.value
    });

  };

  const addBook = async () => {

    try {

      await axios.post(
        "http://localhost:5000/api/books",
        form
      );

      alert(
        "Book Added Successfully"
      );

      setForm({
        title: "",
        author: "",
        category: "",
        image: "",
        price: "",
        stock: ""
      });

      fetchBooks();

    } catch (error) {

      console.log(error);

      alert("Failed To Add Book");

    }

  };

  const deleteBook = async (id) => {

    try {

      await axios.delete(
        `http://localhost:5000/api/books/${id}`
      );

      fetchBooks();

    } catch (error) {

      console.log(error);

    }

  };

  const logout = () => {

    localStorage.clear();

    navigate("/");

  };

  return (

    <div className="admin-page">

      {/* NAVBAR */}

      <div className="admin-navbar">

        <div className="admin-logo">

          <FaBook />

          <h2>
            Library Admin Panel
          </h2>

        </div>

        <div className="profile-section">

          <span>
            {adminName}
          </span>

          <FaUserCircle
            className="profile-icon"
            onClick={() =>
              setShowMenu(!showMenu)
            }
          />

          {showMenu && (

            <div className="dropdown">

              <button
                onClick={logout}
              >

                <FaSignOutAlt />

                Logout

              </button>

            </div>

          )}

        </div>

      </div>

      {/* PAGE TITLE */}

      <h1
        style={{
          textAlign: "center",
          marginBottom: "25px"
        }}
      >
        Manage Library Books
      </h1>

      {/* ADD BOOK FORM */}

      <div className="admin-form">

        <input
          name="title"
          placeholder="Book Title"
          value={form.title}
          onChange={handleChange}
        />

        <input
          name="author"
          placeholder="Author"
          value={form.author}
          onChange={handleChange}
        />

        <input
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
        />

        <input
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
        />

        <input
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
        />

        <input
          name="stock"
          placeholder="Stock"
          value={form.stock}
          onChange={handleChange}
        />

        <button
          onClick={addBook}
        >
          Add Book
        </button>

      </div>

      {/* BOOK GRID */}

      <div className="admin-grid">

        {books.map((book) => (

          <div
            className="admin-card"
            key={book._id}
          >

            <img
              src={book.image}
              alt={book.title}
            />

            <h3>
              {book.title}
            </h3>

            <p>
              Author:
              {" "}
              {book.author}
            </p>

            <p>
              Category:
              {" "}
              {book.category}
            </p>

            <p>
              ₹ {book.price}
            </p>

            <p>
              Stock:
              {" "}
              {book.stock}
            </p>

            <button
              onClick={() =>
                deleteBook(book._id)
              }
            >
              Delete Book
            </button>

          </div>

        ))}

      </div>

    </div>

  );
}

export default AdminDashboard;