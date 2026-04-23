import React from "react";
import "./NGOCard.css";

function NGOCard({ name, location, help, contact, active = true }) {

  return (
    <div className="ngo-card">

      <h3>🤝 {name}</h3>

      <p>📍 <strong>{location}</strong></p>
      <p>💡 {help}</p>

      <p>📞 {contact}</p>

      {/* ✅ Status */}
      <p className={active ? "active" : "inactive"}>
        {active ? "✅ Available" : "❌ Not Available"}
      </p>

      {/* ✅ Button */}
      <button
        className="contact-btn"
        disabled={!active}
        onClick={() => alert(`Contacting ${name}...`)}
      >
        {active ? "Contact Now" : "Unavailable"}
      </button>

    </div>
  );
}

export default NGOCard;