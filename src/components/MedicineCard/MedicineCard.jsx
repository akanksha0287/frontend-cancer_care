import React from "react";
import "./MedicineCard.css";

function MedicineCard({ name, price, genericPrice, availability, category }) {

  const savings = genericPrice ? price - genericPrice : 0;

  return (
    <div className="medicine-card">

      <h3>💊 {name}</h3>

      <p>📂 {category}</p>

      <p>🏷 Brand Price: ₹{price}</p>

      {/* ✅ Generic comparison */}
      {genericPrice && (
        <>
          <p>💊 Generic Price: ₹{genericPrice}</p>
          <p className="savings">💰 You Save: ₹{savings}</p>
        </>
      )}

      {/* ✅ Availability */}
      <p className={availability ? "available" : "not-available"}>
        {availability ? "✅ Available" : "❌ Not Available"}
      </p>

      {/* ✅ Smart Button */}
      <button
        className="req-btn"
        disabled={!availability}
        onClick={() => alert(`Request sent for ${name}`)}
      >
        {availability ? "Request Medicine" : "Out of Stock"}
      </button>

    </div>
  );
}

export default MedicineCard;