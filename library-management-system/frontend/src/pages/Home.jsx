import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (

    <div className="home">

      <nav className="home-nav">

        <h2>📚 LibraryHub</h2>

        <div>

          <button
            onClick={() => navigate("/login")}
          >
            Login
          </button>

          <button
            onClick={() => navigate("/register")}
          >
            Register
          </button>

        </div>

      </nav>

      <div className="hero">

        <h1>
          Digital Library Management System
        </h1>

        <p>
          Discover • Borrow • Manage • Explore
          Thousands Of Books
        </p>

        <div className="hero-buttons">

          <button
            onClick={() => navigate("/login")}
          >
            User Login
          </button>

          <button
            onClick={() => navigate("/register")}
          >
            User Register
          </button>

          <button
            onClick={() => navigate("/admin-register")}
          >
            Register Admin
          </button>

        </div>

      </div>

      <div className="stats">

        <div className="stat-card">
          <h1>10000+</h1>
          <p>Books</p>
        </div>

        <div className="stat-card">
          <h1>250+</h1>
          <p>Categories</p>
        </div>

        <div className="stat-card">
          <h1>5000+</h1>
          <p>Users</p>
        </div>

      </div>

    </div>

  );
}

export default Home;