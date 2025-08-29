// src/screens/FairsInProgressScreen.js
import React from "react";

function ManagerFairsInProgressScreen() {
  // Dummy data for demonstration
  const fairs = [
    { id: 1, name: "FW1176", progress: "75%", vendor: "HAL" },
    { id: 2, name: "NQ7285", progress: "50%", vendor: "RR" },
  ];

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>FAIRs In Progress</h2>
      <p style={subtitleStyle}>Here is a list of FAIRs that are currently ongoing.</p>

      <div style={cardContainerStyle}>
        {fairs.map((fair) => (
          <div key={fair.id} style={cardStyle}>
            <h3 style={fairNameStyle}>{fair.name}</h3>
            <p style={fairInfoStyle}><strong>Progress:</strong> {fair.progress}</p>
            <p style={fairInfoStyle}><strong>Vendor:</strong> {fair.vendor}</p>
            <button style={detailsBtn}>View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Styles
const containerStyle = {
  padding: "30px",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  backgroundColor: "#f0f9ff",
  minHeight: "100%",
};

const titleStyle = {
  color: "#1e3a8a",
  fontSize: "28px",
  marginBottom: "5px",
};

const subtitleStyle = {
  color: "#475569",
  fontSize: "16px",
  marginBottom: "25px",
};

const cardContainerStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
  gap: "20px",
};

const cardStyle = {
  background: "#ffffff",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
  transition: "transform 0.2s, box-shadow 0.2s",
};

const fairNameStyle = {
  fontSize: "20px",
  color: "#1e293b",
  marginBottom: "10px",
};

const fairInfoStyle = {
  color: "#475569",
  marginBottom: "8px",
  fontSize: "14px",
};

const detailsBtn = {
  padding: "8px 15px",
  backgroundColor: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
  marginTop: "10px",
  transition: "background-color 0.2s",
};

export default ManagerFairsInProgressScreen;
