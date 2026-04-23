import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import "./Dashboard.css";

const Dashboard = () => {

  const navigate = useNavigate();
  const { user } = useContext(AuthContext); // 🔥 use context

  return (
    <div className="dashboard">

      {/* 👤 USER PROFILE */}
      <div className="profile-card">
        <h2>Welcome, {user?.name || "User"} 👋</h2>
        <div className="profile-info">
          <p>📍 {user?.city}</p>
          <p>💰 {user?.income} Income</p>
          <p>🏥 {user?.treatment}</p>
        </div>
      </div>

      {/* 📊 STATS */}
      <div className="stats-container">

        <div className="stat-card">
          <h3>🏥 Hospitals</h3>
          <p>10+</p>
        </div>

        <div className="stat-card">
          <h3>💊 Medicines</h3>
          <p>30+</p>
        </div>

        <div className="stat-card">
          <h3>🤝 NGOs</h3>
          <p>15+</p>
        </div>

        <div className="stat-card">
          <h3>💰 Schemes</h3>
          <p>5+</p>
        </div>

      </div>

      {/* ⚡ QUICK ACTIONS */}
      <div className="actions">

        <button onClick={() => navigate("/hospitals")}>
          🏥 Find Hospitals
        </button>

        <button onClick={() => navigate("/medicines")}>
          💊 Check Medicines
        </button>

        <button onClick={() => navigate("/schemes")}>
          💰 View Schemes
        </button>

        <button onClick={() => navigate("/appointment")}>
          📅 Book Appointment
        </button>

      </div>

    </div>
  );
};

export default Dashboard;