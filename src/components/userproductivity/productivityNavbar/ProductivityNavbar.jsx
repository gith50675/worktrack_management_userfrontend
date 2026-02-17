import React from 'react'
import "./ProductivityNavbar.css"
import { CiSearch } from "react-icons/ci";
import { IoNotificationsOutline } from "react-icons/io5";

const ProductivityNavbar = () => {
  return (
    <>
      <nav className="project-navbar">
        <div className="project-navtitle">Productivity</div>

        <div className="navbar-right">
          <div className="project-search-box">
            <CiSearch className="project-search-icon" />
            <input
              className="project-search-input"
              type="project-text"
              placeholder="Start Searching Here..."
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
    </>
  )
}

export default ProductivityNavbar
