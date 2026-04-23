import React from "react";
import "./SchemeCard.css";

function SchemeCard({ name, income, benefit, documents, link }) {
  return (
    <div className="scheme-card">

      <h3>💰 {name}</h3>

      <p>👥 Eligibility: {income} Income</p>
      <p>🎯 Benefit: {benefit}</p>
      <p>📄 Documents: {documents}</p>

      <button
        className="apply-btn"
        onClick={() => window.open(link, "_blank")}
      >
        Apply Now
      </button>

    </div>
  );
}

export default SchemeCard;