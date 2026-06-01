import {
  FaUserCircle,
  FaSignOutAlt
} from "react-icons/fa";

import { useState } from "react";

import AddBook from "../components/AddBook";

import BookList from "../components/BookList";

import SearchBar from "../components/SearchBar";

function Dashboard() {

  const [showMenu, setShowMenu] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const name =
    localStorage.getItem("name");

  return (

    <div className="dashboard">

      {/* NAVBAR */}

      <div className="modern-navbar">

        <h1>
          Welcome {name}
        </h1>

        <div className="profile-area">

          <FaUserCircle
            className="profile-icon"
            onClick={() =>
              setShowMenu(!showMenu)
            }
          />

          {showMenu && (

            <div className="menu">

              <button>
                <FaSignOutAlt />
                Logout
              </button>

            </div>

          )}

        </div>

      </div>

      {/* SEARCH */}

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      {/* BOOK SECTION */}

      <div className="dashboard-content">

        <AddBook />

        <BookList search={search} />

      </div>

    </div>

  );
}

export default Dashboard;