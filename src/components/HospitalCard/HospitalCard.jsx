import React from "react";
import { useNavigate } from "react-router-dom";
import "./HospitalCard.css";

function HospitalCard({ name, location, beds, contact }) {

  const navigate = useNavigate();

  const handleBook = () => {
    navigate("/appointment", { state: { hospital: name } });
  };

  return (
    <div className="hospital-card">

      <div className="hospital-top">
        <h3>🏥 {name}</h3>
        <span className={beds > 0 ? "status open" : "status full"}>
          {beds > 0 ? "Open" : "Full"}
        </span>
      </div>

      <p>📍 {location}</p>
      <p>🛏 Beds Available: {beds}</p>
      <p>📞 {contact}</p>

      <button 
        className="book-btn"
        disabled={beds === 0}
        onClick={handleBook}
      >
        {beds > 0 ? "Book Appointment" : "Not Available"}
      </button>

    </div>
  );
}

export default HospitalCard;