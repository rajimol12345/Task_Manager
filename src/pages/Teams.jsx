import React, { useEffect, useState } from "react";
import "./Teams.css";

// Move defaultMembers outside the component
const defaultMembers = [
  {
    id: 1,
    name: "Ramesh Kumar",
    role: "Project Manager",
    permission: "Full Access",
    avatar: "https://ui-avatars.com/api/?name=Ramesh+Kumar",
  },
  {
    id: 2,
    name: "Anitha Devi",
    role: "UI/UX Designer",
    permission: "Edit Access",
    avatar: "https://ui-avatars.com/api/?name=Anitha+Devi",
  },
  {
    id: 3,
    name: "Sanjay Patel",
    role: "Frontend Developer",
    permission: "Edit Access",
    avatar: "https://ui-avatars.com/api/?name=Sanjay+Patel",
  },
  {
    id: 4,
    name: "Priya Sharma",
    role: "Backend Developer",
    permission: "Restricted Access",
    avatar: "https://ui-avatars.com/api/?name=Priya+Sharma",
  },
];

const Teams = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newMember, setNewMember] = useState({
    name: "",
    role: "",
    permission: "Full Access",
  });

  // Load data from localStorage
  useEffect(() => {
    const storedMembers = localStorage.getItem("teamMembers");

    if (storedMembers) {
      setTeamMembers(JSON.parse(storedMembers));
    } else {
      setTeamMembers(defaultMembers);
      localStorage.setItem("teamMembers", JSON.stringify(defaultMembers));
    }
  }, []); // No ESLint warning now

  // Update localStorage whenever teamMembers changes
  useEffect(() => {
    if (teamMembers.length > 0) {
      localStorage.setItem("teamMembers", JSON.stringify(teamMembers));
    }
  }, [teamMembers]);

  const handleInput = (e) => {
    setNewMember({ ...newMember, [e.target.name]: e.target.value });
  };

  const addMember = () => {
    if (!newMember.name || !newMember.role) {
      alert("Please fill all fields");
      return;
    }

    const avatarURL = `https://ui-avatars.com/api/?name=${newMember.name.replace(
      " ",
      "+"
    )}`;

    const newData = {
      id: teamMembers.length + 1,
      name: newMember.name,
      role: newMember.role,
      permission: newMember.permission,
      avatar: avatarURL,
    };

    setTeamMembers([...teamMembers, newData]);
    setNewMember({ name: "", role: "", permission: "Full Access" });
    setShowModal(false);
  };

  return (
    <div className="teams-container">
      <div className="teams-header">
        <h2>✔ Teams</h2>
        <button className="add-member-btn" onClick={() => setShowModal(true)}>
          + Add Member
        </button>
      </div>

      <div className="teams-list">
        {teamMembers.map((member) => (
          <div className="team-card" key={member.id}>
            <div className="team-info">
              <img src={member.avatar} alt={member.name} className="team-avatar" />
              <div className="team-details">
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            </div>

            <div className="team-permission">
              <span
                className={`permission-box ${member.permission
                  .replace(" ", "")
                  .toLowerCase()}`}
              >
                {member.permission}
              </span>

              <button className="manage-btn">Manage</button>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>Add New Team Member</h2>

            <div className="modal-input-group">
              <label>Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                value={newMember.name}
                onChange={handleInput}
              />
            </div>

            <div className="modal-input-group">
              <label>Role</label>
              <input
                type="text"
                name="role"
                placeholder="Enter role"
                value={newMember.role}
                onChange={handleInput}
              />
            </div>

            <div className="modal-input-group">
              <label>Permission</label>
              <select
                name="permission"
                value={newMember.permission}
                onChange={handleInput}
              >
                <option>Full Access</option>
                <option>Edit Access</option>
                <option>Restricted Access</option>
              </select>
            </div>

            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button className="save-btn" onClick={addMember}>
                Add Member
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Teams;
