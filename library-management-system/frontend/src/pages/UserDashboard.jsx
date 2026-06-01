import { useEffect, useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

import {
  FaShoppingCart,
  FaUserCircle
} from "react-icons/fa";

function UserDashboard() {

  const [books, setBooks] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [cartCount, setCartCount] =
    useState(0);

  const [showMenu, setShowMenu] =
    useState(false);

  const navigate = useNavigate();

  const name =
    localStorage.getItem("name");

  useEffect(() => {

    fetchBooks();

    const cart =
      JSON.parse(
        localStorage.getItem("cart")
      ) || [];

    setCartCount(cart.length);

  }, []);

  const fetchBooks = async () => {

    const res =
      await axios.get(
        "http://localhost:5000/api/books"
      );

    setBooks(res.data);

  };

  const addToCart = (book) => {

    const cart =
      JSON.parse(
        localStorage.getItem("cart")
      ) || [];

    cart.push(book);

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );

    setCartCount(cart.length);

  };

  const logout = () => {

    localStorage.clear();

    navigate("/");

  };

  const filteredBooks =
    books.filter(
      (book) =>
        book.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        book.author
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  return (

    <div>

      <div className="navbar">

        <h2>📚 Library Store</h2>

        <input
          placeholder="Search books..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
        />

        <div
          className="cart-icon"
          onClick={() =>
            navigate("/cart")
          }
        >

          <FaShoppingCart />

          <span className="cart-badge">
            {cartCount}
          </span>

        </div>

        <div
          className="profile-section"
        >

          <FaUserCircle
            size={30}
            onClick={() =>
              setShowMenu(
                !showMenu
              )
            }
          />

          <span>{name}</span>

          {showMenu && (

            <div
              className="profile-menu"
            >

              <button
                onClick={logout}
              >
                Logout
              </button>

            </div>

          )}

        </div>

      </div>

      <div className="grid">

        {filteredBooks.map(
          (book) => (

            <div
              className="card"
              key={book._id}
            >

              <img
                src={book.image}
                alt=""
              />

              <h3>
                {book.title}
              </h3>

              <p>
                {book.author}
              </p>

              <p>
                ₹ {book.price}
              </p>

              <button
                onClick={() =>
                  addToCart(book)
                }
              >
                Add To Cart
              </button>

            </div>

          )
        )}

      </div>

    </div>

  );
}

export default UserDashboard;