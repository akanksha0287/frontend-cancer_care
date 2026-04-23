import React, { useState } from "react";
import MedicineCard from "../../components/MedicineCard/MedicineCard";
import "./Medicines.css";

function Medicines() {

  const [search, setSearch] = useState("");
  const [showAvailable, setShowAvailable] = useState(false);
  const [category, setCategory] = useState("All");

  const medicines = [

    // 🧬 Chemotherapy
    { name: "Cisplatin", price: 2000, genericPrice: 700, availability: true, category: "Chemotherapy" },
    { name: "Carboplatin", price: 1800, genericPrice: 600, availability: true, category: "Chemotherapy" },
    { name: "Cyclophosphamide", price: 1500, genericPrice: 500, availability: false, category: "Chemotherapy" },
    { name: "Doxorubicin", price: 2200, genericPrice: 800, availability: true, category: "Chemotherapy" },
    { name: "Paclitaxel", price: 3000, genericPrice: 1000, availability: false, category: "Chemotherapy" },

    // 🎯 Targeted Therapy
    { name: "Imatinib", price: 5000, genericPrice: 2000, availability: true, category: "Targeted Therapy" },
    { name: "Erlotinib", price: 4800, genericPrice: 1800, availability: false, category: "Targeted Therapy" },
    { name: "Gefitinib", price: 4500, genericPrice: 1700, availability: true, category: "Targeted Therapy" },

    // 🛡️ Immunotherapy
    { name: "Nivolumab", price: 8000, genericPrice: 3000, availability: true, category: "Immunotherapy" },
    { name: "Pembrolizumab", price: 8500, genericPrice: 3200, availability: false, category: "Immunotherapy" },

    // ⚖️ Hormone Therapy
    { name: "Tamoxifen", price: 500, genericPrice: 150, availability: true, category: "Hormone Therapy" },
    { name: "Letrozole", price: 600, genericPrice: 200, availability: true, category: "Hormone Therapy" },

    // 💊 Supportive
    { name: "Ondansetron", price: 300, genericPrice: 100, availability: true, category: "Supportive" },
    { name: "Dexamethasone", price: 200, genericPrice: 80, availability: true, category: "Supportive" }

  ];

  // 🔍 FILTER LOGIC
  const filteredMedicines = medicines.filter((med) => {

    const matchSearch = med.name.toLowerCase().includes(search.toLowerCase());

    const matchAvailability = showAvailable ? med.availability : true;

    const matchCategory = category === "All" ? true : med.category === category;

    return matchSearch && matchAvailability && matchCategory;
  });

  return (
    <div className="medicine-page">

      <h1>💊 Medicine Finder</h1>

      {/* 🔍 SEARCH */}
      <input
        type="text"
        placeholder="Search medicine..."
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 📂 CATEGORY */}
      <select
        className="dropdown"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Chemotherapy">Chemotherapy</option>
        <option value="Targeted Therapy">Targeted Therapy</option>
        <option value="Immunotherapy">Immunotherapy</option>
        <option value="Hormone Therapy">Hormone Therapy</option>
        <option value="Supportive">Supportive</option>
      </select>

      {/* ✅ AVAILABILITY FILTER */}
      <label className="filter-box">
        <input
          type="checkbox"
          checked={showAvailable}
          onChange={() => setShowAvailable(!showAvailable)}
        />
        Show Available Only
      </label>

      {/* 💊 LIST */}
      <div className="medicine-list">
        {filteredMedicines.length > 0 ? (
          filteredMedicines.map((med, index) => (
            <MedicineCard
              key={index}
              name={med.name}
              price={med.price}
              genericPrice={med.genericPrice}
              availability={med.availability}
              category={med.category}
            />
          ))
        ) : (
          <p>No medicines found</p>
        )}
      </div>

    </div>
  );
}

export default Medicines;