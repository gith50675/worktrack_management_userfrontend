import React from "react";
import "./DashboardNavbar.css";
import { IoSearchOutline, IoNotificationsOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";

const DashboardNavbar = ({ title = "Dashboard" }) => {
  return (
    <nav className="dashboard-navbar">
      <div className="dashboard-title">{title}</div>

      <div className="navbar-right">
        <div className="search-box">
          <IoSearchOutline className="search-icon" />
          <input
            type="text"
            placeholder="Start Searching Here..."
            className="search-input"
          />
        </div>

        <div className="nav-actions">
          <div className="notification-bell">
            <IoNotificationsOutline />
            <span className="notification-dot"></span>
          </div>
          <div className="user-profile">
            <img src="https://i.pravatar.cc/150?u=user" alt="Profile" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default DashboardNavbar;
