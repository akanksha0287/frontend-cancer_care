import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import "./Sidebar.css";

function Sidebar() {

  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext); // 🔥 context use

  const handleLogout = () => {
    logout();        // 🔥 use context logout
    navigate("/");   // redirect
  };

  return (
    <div className="sidebar">

      {/* 🔷 LOGO */}
      <h2 className="logo">💙 CancerCare</h2>

      {/* 👤 USER */}
      <div className="user-info">
        <p>👤 {user?.name || "User"}</p>
        <span>{user?.city}</span>
      </div>

      {/* 📌 NAVIGATION */}
      <nav>
        <NavLink to="/dashboard">🏠 Dashboard</NavLink>
        <NavLink to="/hospitals">🏥 Hospitals</NavLink>
        <NavLink to="/medicines">💊 Medicines</NavLink>
        <NavLink to="/ngos">🤝 NGOs</NavLink>
        <NavLink to="/schemes">📜 Schemes</NavLink>
        <NavLink to="/appointment">📅 Appointment</NavLink>
      </nav>

      {/* 🚪 LOGOUT */}
      <button className="logout-btn" onClick={handleLogout}>
        🚪 Logout
      </button>

    </div>
  );
}

export default Sidebar;