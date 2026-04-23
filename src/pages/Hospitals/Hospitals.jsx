import React, { useState } from "react";
import HospitalCard from "../../components/HospitalCard/HospitalCard";
import "./Hospitals.css";

function Hospitals() {

  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All");
  const [availableOnly, setAvailableOnly] = useState(false);

  const hospitals = [
    {
      name: "AIIMS Delhi",
      location: "Delhi",
      beds: 20,
      contact: "011-26588500"
    },
    {
      name: "Tata Memorial Hospital",
      location: "Mumbai",
      beds: 5,
      contact: "022-24177000"
    },
    {
      name: "Apollo Cancer Centre",
      location: "Chennai",
      beds: 0,
      contact: "044-28293333"
    },
    {
      name: "Rajiv Gandhi Cancer Institute",
      location: "Delhi",
      beds: 12,
      contact: "011-47022222"
    }
  ];

  // 🔍 FILTER LOGIC
  const filteredHospitals = hospitals.filter((h) => {

    const matchSearch = h.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCity = city === "All"
      ? true
      : h.location === city;

    const matchAvailability = availableOnly
      ? h.beds > 0
      : true;

    return matchSearch && matchCity && matchAvailability;
  });

  return (
    <div className="hospital-page">

      <h1>🏥 Hospitals</h1>

      {/* 🔍 SEARCH */}
      <input
        type="text"
        placeholder="Search hospital..."
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 📍 CITY FILTER */}
      <select
        className="dropdown"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      >
        <option value="All">All Cities</option>
        <option value="Delhi">Delhi</option>
        <option value="Mumbai">Mumbai</option>
        <option value="Chennai">Chennai</option>
      </select>

      {/* 🛏 FILTER */}
      <label className="filter-box">
        <input
          type="checkbox"
          checked={availableOnly}
          onChange={() => setAvailableOnly(!availableOnly)}
        />
        Beds Available Only
      </label>

      {/* 🏥 LIST */}
      <div className="hospital-list">
        {filteredHospitals.length > 0 ? (
          filteredHospitals.map((h, index) => (
            <HospitalCard
              key={index}
              name={h.name}
              location={h.location}
              beds={h.beds}
              contact={h.contact}
            />
          ))
        ) : (
          <p>No hospitals found</p>
        )}
      </div>

    </div>
  );
}

export default Hospitals;