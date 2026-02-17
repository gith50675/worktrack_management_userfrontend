import React from "react";
import "./TaskNavbar.css";
import { CiSearch } from "react-icons/ci";
import { IoNotificationsOutline } from "react-icons/io5";

const TaskNavbar = ({ onSearch }) => {
  return (
    <nav className="dashboard-navbar">
      <div className="dashboard-title">Tasks</div>

      <div className="navbar-right">
        <div className="search-box">
          <CiSearch className="search-icon" />
          <input
            className="search-input"
            type="text"
            placeholder="Start Searching Here..."
            onChange={(e) => onSearch(e.target.value)}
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

export default TaskNavbar;
