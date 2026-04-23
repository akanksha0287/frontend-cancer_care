import React, { useState } from "react";
import SchemeCard from "../../components/SchemeCard/SchemeCard";
import "./Schemes.css";

function Schemes() {

  const [search, setSearch] = useState("");
  const [income, setIncome] = useState("All");

  const schemes = [
    {
      name: "Ayushman Bharat PM-JAY",
      income: "Low",
      benefit: "Free treatment up to ₹5 lakh",
      documents: "Aadhaar Card, Ration Card",
      link: "https://pmjay.gov.in"
    },
    {
      name: "Rashtriya Arogya Nidhi",
      income: "Low",
      benefit: "Financial assistance for poor patients",
      documents: "Income Certificate, Medical Report",
      link: "#"
    },
    {
      name: "State Cancer Aid Scheme",
      income: "Medium",
      benefit: "Partial cost coverage",
      documents: "ID Proof, Medical Bills",
      link: "#"
    },
    {
      name: "Health Minister Cancer Fund",
      income: "Low",
      benefit: "Emergency cancer support",
      documents: "Doctor Certificate, Income Proof",
      link: "#"
    }
  ];

  // 🔍 FILTER
  const filteredSchemes = schemes.filter((scheme) => {

    const matchSearch = scheme.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchIncome =
      income === "All" ? true : scheme.income === income;

    return matchSearch && matchIncome;
  });

  return (
    <div className="scheme-page">

      <h1>💰 Financial Assistance</h1>

      {/* 🔍 SEARCH */}
      <input
        type="text"
        placeholder="Search scheme..."
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 💸 INCOME FILTER */}
      <select
        className="dropdown"
        value={income}
        onChange={(e) => setIncome(e.target.value)}
      >
        <option value="All">All Income Levels</option>
        <option value="Low">Low Income</option>
        <option value="Medium">Medium Income</option>
      </select>

      {/* 📋 LIST */}
      <div className="scheme-list">
        {filteredSchemes.length > 0 ? (
          filteredSchemes.map((scheme, index) => (
            <SchemeCard
              key={index}
              name={scheme.name}
              income={scheme.income}
              benefit={scheme.benefit}
              documents={scheme.documents}
              link={scheme.link}
            />
          ))
        ) : (
          <p>No schemes found</p>
        )}
      </div>

    </div>
  );
}

export default Schemes;