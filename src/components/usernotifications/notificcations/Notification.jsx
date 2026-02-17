import React, { useEffect, useState } from "react";
import "./Notification.css";
import api from "../../../api/api";
import { FiCheckCircle, FiBell, FiPlusCircle, FiXCircle, FiInfo } from "react-icons/fi";

const Notification = () => {
  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {
    try {
      const res = await api.get("/admin_app/notifications/");
      setNotifications(res.data);
    } catch (error) {
      console.error("Failed to load notifications");
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 15000);
    return () => clearInterval(interval);
  }, []);

  const timeAgo = (dateStr) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) return "Just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  const getIcon = (message) => {
    if (message.toLowerCase().includes("assigned")) return <FiPlusCircle className="cyber-notif-icon assignment" />;
    if (message.toLowerCase().includes("completed") || message.toLowerCase().includes("done")) return <FiCheckCircle className="cyber-notif-icon success" />;
    if (message.toLowerCase().includes("error") || message.toLowerCase().includes("failed")) return <FiXCircle className="cyber-notif-icon error" />;
    return <FiInfo className="cyber-notif-icon info" />;
  };

  return (
    <div className="notification-page-container">
      <div className="notification-header-section">
        <div className="header-info">
          <h2 className="cyber-glitch-text">Activity Stream</h2>
          <p className="header-subtitle">Real-time updates and task assignments</p>
        </div>
        <div className="notification-actions">
          <button className="pill-action-btn">Mark all read</button>
          <button className="pill-action-btn clear">Clear All</button>
        </div>
      </div>

      <div className="cyber-notification-list">
        {notifications.length > 0 ? (
          notifications.map((notif) => {
            const isAssigned = notif.message.toLowerCase().includes("assigned");
            return (
              <div key={notif.id} className={`cyber-notif-card ${!notif.is_read ? 'unread' : ''} ${isAssigned ? 'priority' : ''}`}>
                <div className="cyber-notif-left">
                  <div className="cyber-icon-glow">
                    {getIcon(notif.message)}
                  </div>
                </div>
                <div className="cyber-notif-content">
                  <p className="cyber-notif-message">{notif.message}</p>
                  <span className="cyber-notif-time">{timeAgo(notif.created_at)}</span>
                </div>
                {!notif.is_read && <div className="cyber-unread-indicator"></div>}
              </div>
            );
          })
        ) : (
          <div className="no-notifications-glass">
            <FiBell className="empty-bell" />
            <p>No new activity to report</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notification;
