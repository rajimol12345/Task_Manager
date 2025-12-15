import React, { useState, useEffect } from "react";
import "./MyProfile.css";

const MyProfile = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState(""); // Load from logged-in user
  const [photo, setPhoto] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPhoto, setNewPhoto] = useState("");

  // Load profile and logged-in user
  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    const savedProfile = JSON.parse(localStorage.getItem("myProfile"));

    if (loggedInUser) {
      setEmail(loggedInUser.email);
    }

    if (savedProfile) {
      setName(savedProfile.name || loggedInUser?.name || "");
      setPhoto(savedProfile.photo || loggedInUser?.photo || "");
      setNewName(savedProfile.name || loggedInUser?.name || "");
      setNewPhoto(savedProfile.photo || loggedInUser?.photo || "");
    } else if (loggedInUser) {
      setName(loggedInUser.name || "");
      setPhoto(loggedInUser.photo || "");
      setNewName(loggedInUser.name || "");
      setNewPhoto(loggedInUser.photo || "");
    }
  }, []);

  // Photo Preview
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setNewPhoto(reader.result);
    reader.readAsDataURL(file);
  };

  // Save Edited Profile
  const saveChanges = () => {
    const updatedProfile = {
      name: newName,
      photo: newPhoto,
    };

    // Save in localStorage
    localStorage.setItem("myProfile", JSON.stringify(updatedProfile));

    // Also update logged-in user
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser")) || {};
    loggedInUser.name = newName;
    loggedInUser.photo = newPhoto;
    localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));

    // Update state
    setName(newName);
    setPhoto(newPhoto);
    setEditMode(false);

    // Trigger storage event for header to update
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <div className="profile-container">
      <h1>My Profile</h1>

      {!editMode ? (
        <div className="profile-card">
          <img
            src={photo || "/default-avatar.png"}
            alt="Profile"
            className="profile-img"
          />
          <h2>{name || "No Name"}</h2>
          <p>{email}</p>
          <button className="edit-btn" onClick={() => setEditMode(true)}>
            Edit Profile
          </button>
        </div>
      ) : (
        <div className="profile-edit-card">
          <h2>Edit Profile</h2>
          <img
            src={newPhoto || "/default-avatar.png"}
            alt="Preview"
            className="profile-img"
          />
          <label className="file-upload">
            Change Photo
            <input type="file" accept="image/*" onChange={handlePhotoChange} />
          </label>
          <input
            type="text"
            className="input-box"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Enter your name"
          />
          <div className="btn-group">
            <button className="save-btn" onClick={saveChanges}>
              Save
            </button>
            <button className="cancel-btn" onClick={() => setEditMode(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyProfile;
