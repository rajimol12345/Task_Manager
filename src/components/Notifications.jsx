import React from "react";
import "./Notifications.css";

const Notifications = ({ notifications, setNotifications }) => {
  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <div className="notification-panel">
      <div className="notif-header">
        <h4>Notifications</h4>
        <button onClick={clearNotifications} className="clear-btn">
          Clear All
        </button>
      </div>

      {notifications.length === 0 ? (
        <p className="empty-msg">No new notifications</p>
      ) : (
        notifications.map((notif, index) => (
          <div
            key={index}
            className={`notif-item ${notif.unread ? "unread" : ""}`}
          >
            <p>{notif.message}</p>
            <span className="notif-time">{notif.time}</span>
          </div>
        ))
      )}
    </div>
  );
};

export default Notifications;
