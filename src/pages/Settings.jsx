import React, { useState, useEffect } from "react";
import "./Settings.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Settings = () => {
  const [settings, setSettings] = useState({
    email: "",
    notifications: false,
  });

  const [loading, setLoading] = useState(true);

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [changingPassword, setChangingPassword] = useState(false);

  //  Load settings from localStorage
  useEffect(() => {
    const storedSettings = localStorage.getItem("settings");

    if (storedSettings) {
      try {
        setSettings(JSON.parse(storedSettings));
      } catch {
        console.error("Failed to parse settings");
      }
    }

    setLoading(false);
  }, []);

  //  Save settings to localStorage when changed
  const saveSettings = (newSettings) => {
    setSettings(newSettings);
    localStorage.setItem("settings", JSON.stringify(newSettings));
  };

  //  Toggle notifications (LOCAL ONLY)
  const handleNotificationsChange = (e) => {
    const updated = { ...settings, notifications: e.target.checked };
    saveSettings(updated);

    toast.success(
      `Notifications ${e.target.checked ? "enabled" : "disabled"}`,
      { position: "bottom-right", autoClose: 2000 }
    );
  };

  //  Handle email update
  const handleEmailChange = (e) => {
    const updated = { ...settings, email: e.target.value };
    saveSettings(updated);
  };

  //  Handle password inputs
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({ ...prev, [name]: value }));
  };

  // Password submission (LOCAL ONLY)
  const handlePasswordSubmit = (e) => {
    e.preventDefault();

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      return toast.error("New passwords do not match", {
        position: "bottom-right",
        autoClose: 2000,
      });
    }

    // OPTIONAL: Save password in localStorage (only if you want)
    localStorage.setItem("userPassword", passwordData.newPassword);

    toast.success("Password changed successfully!", {
      position: "bottom-right",
      autoClose: 2000,
    });

    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setChangingPassword(false);
  };

  if (loading)
    return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading settings...</p>;

  return (
    <div className="settings-container">
      <ToastContainer />

      <h2>User Settings</h2>

      <div className="settings-form">
        <label>
          Email:
          <input
            type="email"
            value={settings.email}
            onChange={handleEmailChange}
            placeholder="Enter your email"
          />
        </label>

        <label className="toggle-label">
          Enable Notifications:
          <input
            type="checkbox"
            checked={settings.notifications}
            onChange={handleNotificationsChange}
          />
        </label>
      </div>

      <h2 style={{ marginTop: "40px" }}>Change Password</h2>
      <form onSubmit={handlePasswordSubmit} className="settings-form">
        <label>
          Current Password:
          <input
            type="password"
            name="currentPassword"
            value={passwordData.currentPassword}
            onChange={handlePasswordChange}
            required
          />
        </label>

        <label>
          New Password:
          <input
            type="password"
            name="newPassword"
            value={passwordData.newPassword}
            onChange={handlePasswordChange}
            required
          />
        </label>

        <label>
          Confirm New Password:
          <input
            type="password"
            name="confirmPassword"
            value={passwordData.confirmPassword}
            onChange={handlePasswordChange}
            required
          />
        </label>

        <button type="submit" disabled={changingPassword}>
          {changingPassword ? "Changing..." : "Change Password"}
        </button>
      </form>
    </div>
  );
};

export default Settings;
