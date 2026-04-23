import React, { useState } from "react";
import NGOCard from "../../components/NGOCard/NGOCard";
import "./NGOs.css";

function NGOs() {

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const [type, setType] = useState("All");

  const ngos = [
    {
      name: "Indian Cancer Society",
      location: "Mumbai",
      help: "Cancer Treatment & Awareness",
      contact: "022-24139437"
      
    },
    {
      name: "Cancer Patients Aid Association (CPAA)",
      location: "Mumbai",
      help: "Financial & Emotional Support",
      contact: "022-24924000"
    },
    {
      name: "CanSupport",
      location: "Delhi",
      help: "Home Care & Palliative Support",
      contact: "011-40554055"
    },
    {
      name: "Uday Foundation",
      location: "Delhi",
      help: "Medical & Blood Support",
      contact: "011-26561488"
    },
    {
      name: "V Care Foundation",
      location: "Mumbai",
      help: "Cancer Counseling & Aid",
      contact: "022-24424800"
    },
    {
      name: "Karunashraya",
      location: "Bangalore",
      help: "Palliative Care",
      contact: "080-66692100"
    },
    {
      name: "Sanjeevani Life Beyond Cancer",
      location: "Delhi",
      help: "Patient Support & Rehabilitation",
      contact: "011-26896363"
    },
    {
      name: "Access Life Foundation",
      location: "Mumbai",
      help: "Child Cancer Support",
      contact: "022-49735555"
    }
  ];

  // 🔍 FILTER LOGIC
  const filteredNGOs = ngos.filter((ngo) => {

    const matchSearch = ngo.name.toLowerCase().includes(search.toLowerCase());

    const matchLocation = location === "All" ? true : ngo.location === location;

    const matchType = type === "All" ? true : ngo.help.includes(type);

    return matchSearch && matchLocation && matchType;
  });

  return (
    <div className="ngo-page">

      <h1>🤝 NGO Support</h1>

      {/* 🔍 SEARCH */}
      <input
        type="text"
        placeholder="Search NGO..."
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 📍 LOCATION FILTER */}
      <select
        className="dropdown"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      >
        <option value="All">All Locations</option>
        <option value="Delhi">Delhi</option>
        <option value="Mumbai">Mumbai</option>
        <option value="Bangalore">Bangalore</option>
      </select>

      {/* 🎯 HELP FILTER */}
      <select
        className="dropdown"
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="All">All Support Types</option>
        <option value="Financial">Financial</option>
        <option value="Palliative">Palliative</option>
        <option value="Child">Child</option>
        <option value="Medical">Medical</option>
      </select>

      {/* 🤝 LIST */}
      <div className="ngo-list">
        {filteredNGOs.length > 0 ? (
          filteredNGOs.map((ngo) => (
            <NGOCard
  name={ngo.name}
  location={ngo.location}
  help={ngo.help}
  contact={ngo.contact}
  active={ngo.active}
/>
          ))
        ) : (
          <p>No NGOs found</p>
        )}
      </div>

    </div>
  );
}

export default NGOs;