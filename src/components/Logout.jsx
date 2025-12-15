// src/components/Logout.jsx
import React from "react";
import "./Logout.css";

const Logout = () => {
  const handleLogout = () => {
    localStorage.removeItem("user"); 
    window.location.href = "/login"; 
  };

  return (
    <div className="logout-container">
      <div className="logout-card">
        <h2>Are you sure you want to logout?</h2>
        <div className="logout-buttons">
          <button className="cancel-btn" onClick={() => window.history.back()}>
            Cancel
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Logout;
