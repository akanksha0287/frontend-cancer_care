import React from "react";
import "./AppointmentCard.css";

function AppointmentCard({ name, hospital, date, time, patientId, onDelete }) {
  return (
    <div className="appointment-card">

      <h3>👤 {name || "Patient"}</h3>

      <p>🏥 {hospital}</p>
      <p>📅 {date} | ⏰ {time}</p>

      {patientId && <p>🆔 {patientId}</p>}

      <button className="cancel-btn" onClick={onDelete}>
        ❌ Cancel Appointment
      </button>

    </div>
  );
}

export default AppointmentCard;