// src/screens/EmployeeFairsDoneScreen.js
import React from "react";


function EmployeeFairsDoneScreen() {
  const fairsDone = [
    { id: 1, name: "FW1176", date: "2025-09-10", vendor: "HAL" },
    { id: 2, name: "NQ7598", date: "2025-08-15", vendor: "RR" },
  ];

  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    minHeight: "100vh",
    background: "linear-gradient(to right, #e3f2fd, #bbdefb)", // ✅ same theme
    fontFamily: "Arial, sans-serif",
    padding: "30px",
  };

  const logoStyle = {
    width: "120px",
    marginBottom: "20px",
  };

  const headingStyle = {
    color: "#0d47a1",
    fontSize: "28px",
    marginBottom: "10px",
  };

  const subtitleStyle = {
    color: "#1565c0",
    fontSize: "16px",
    marginBottom: "25px",
  };

  const cardContainerStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "20px",
    width: "100%",
    maxWidth: "1000px",
  };

  const cardStyle = {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
    textAlign: "center",
    transition: "transform 0.2s, box-shadow 0.2s",
  };

  const fairNameStyle = {
    fontSize: "20px",
    color: "#0d47a1",
    marginBottom: "10px",
  };

  const fairInfoStyle = {
    color: "#475569",
    marginBottom: "8px",
    fontSize: "14px",
  };

  const detailsBtn = {
    padding: "10px 15px",
    backgroundColor: "white",
    color: "#007bff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
    marginTop: "10px",
    transition: "0.3s",
  };

  return (
    <div style={containerStyle}>
      

      <h2 style={headingStyle}>Fairs Done</h2>
      <p style={subtitleStyle}>
        Here is a list of FAIRs you have completed successfully.
      </p>

      <div style={cardContainerStyle}>
        {fairsDone.map((fair) => (
          <div
            key={fair.id}
            style={cardStyle}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "scale(1.03)";
              e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.15)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 6px 18px rgba(0,0,0,0.1)";
            }}
          >
            <h3 style={fairNameStyle}>{fair.name}</h3>
            <p style={fairInfoStyle}>
              <strong>Date:</strong> {fair.date}
            </p>
            <p style={fairInfoStyle}>
              <strong>Vendor:</strong> {fair.vendor}
            </p>
            <button
              style={detailsBtn}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = "#e6e6e6";
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = "white";
              }}
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EmployeeFairsDoneScreen;
