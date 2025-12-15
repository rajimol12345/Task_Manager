import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaTasks,
  FaClipboardList,
  FaUsers,
  FaCalendarAlt,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";
import "./Sidebar.css";

const Sidebar = ({ sidebarOpen }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const menu = [
    { title: "Dashboard", path: "/", icon: <FaHome /> },
    { title: "My Tasks", path: "/my-tasks", icon: <FaTasks /> },
    { title: "All Tasks", path: "/all-tasks", icon: <FaClipboardList /> },
    { title: "Teams", path: "/teams", icon: <FaUsers /> },
    { title: "Calendar", path: "/calendar", icon: <FaCalendarAlt /> },
    { title: "Reports", path: "/reports", icon: <FaChartBar /> },
    { title: "Settings", path: "/settings", icon: <FaCog /> },
  ];

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser"); // remove login
    navigate("/"); // redirect to dashboard or login page
  };

  return (
    <div className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
      <div className="sidebar-logo">{sidebarOpen ? "Task Manager" : "TM"}</div>

      <ul className="menu">
        {menu.map((item) => (
          <li
            key={item.title}
            className={location.pathname === item.path ? "active" : ""}
          >
            <Link to={item.path}>
              {item.icon}
              {sidebarOpen && <span>{item.title}</span>}
            </Link>
          </li>
        ))}

        {/* Logout */}
        <li className="logout" onClick={handleLogout}>
          <div className="logout-btn">
            <FaSignOutAlt />
            {sidebarOpen && <span>Logout</span>}
          </div>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
