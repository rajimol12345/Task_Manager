import React, { useState, useEffect } from "react";
import {useNavigate } from "react-router-dom";
import { FaBars, FaBell, FaSearch, FaUserCircle } from "react-icons/fa";
import "./Header.css";

const Header = ({ toggleSidebar }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [user, setUser] = useState({ name: "", photo: "" });
  const navigate = useNavigate();

  // Load profile data
  const loadProfile = () => {
    const savedProfile = JSON.parse(localStorage.getItem("myProfile"));
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    setUser({
      name: savedProfile?.name || loggedInUser?.name || "No Name",
      photo: savedProfile?.photo || loggedInUser?.photo || "/default-avatar.png",
    });
  };

  useEffect(() => {
    loadProfile();

    // Listen to storage changes (when profile updates)
    const handleStorageChange = () => loadProfile();
    window.addEventListener("storage", handleStorageChange);

    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleProfileClick = () => {
    navigate("/profile");
    setDropdownOpen(false);
  };

  return (
    <header className="header">
      {/* Sidebar Toggle */}
      <button className="menu-button" onClick={toggleSidebar}>
        <FaBars />
      </button>

      {/* Search Bar */}
      <div className="header-search">
        <FaSearch className="search-icon" />
        <input type="text" placeholder="Search tasks..." />
      </div>

      {/* Right Section */}
      <div className="header-right">
        <FaBell className="header-icon bell" />

        <div className="profile-section">
          <img
            src={user.photo}
            alt="User"
            className="user-avatar"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          />
          <span
            className="user-name"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            {user.name}
          </span>

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div className="profile-dropdown">
              <div className="dropdown-item" onClick={handleProfileClick}>
                <FaUserCircle />
                <span>My Profile</span>
              </div>
              {/* Optional: Logout */}
              <div
                className="dropdown-item"
                onClick={() => {
                  localStorage.removeItem("loggedInUser");
                  navigate("/");
                }}
              >
                <FaUserCircle />
                <span>Logout</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
