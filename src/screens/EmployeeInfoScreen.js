// src/screens/EmployeeInfoScreen.js
import React, { useState, useEffect } from "react";

function EmployeeInfoScreen() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const storedEmployees = JSON.parse(localStorage.getItem("employees")) || [];
    setEmployees(storedEmployees);
  }, []);

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Employee Information</h2>
      <p style={subtitleStyle}>All employees created by the manager are listed below.</p>

      {employees.length === 0 ? (
        <p style={noDataStyle}>No employees created yet.</p>
      ) : (
        <div style={tableContainer}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>ID</th>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Password</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp, index) => (
                <tr key={index} style={index % 2 === 0 ? evenRow : oddRow}>
                  <td style={tdStyle}>{emp.id}</td>
                  <td style={tdStyle}>{emp.email}</td>
                  <td style={tdStyle}>{emp.password}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// Styles
const containerStyle = {
  padding: "30px",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  backgroundColor: "#f0f4f8",
  minHeight: "100%",
};

const titleStyle = {
  fontSize: "28px",
  color: "#1e3a8a",
  marginBottom: "5px",
};

const subtitleStyle = {
  fontSize: "16px",
  color: "#475569",
  marginBottom: "20px",
};

const noDataStyle = {
  fontSize: "16px",
  color: "#64748b",
  marginTop: "20px",
};

const tableContainer = {
  overflowX: "auto",
  borderRadius: "12px",
  boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  minWidth: "600px",
};

const thStyle = {
  borderBottom: "2px solid #e2e8f0",
  textAlign: "left",
  padding: "12px 15px",
  backgroundColor: "#3b82f6",
  color: "#fff",
  fontWeight: "600",
};

const tdStyle = {
  padding: "12px 15px",
  color: "#1e293b",
};

const evenRow = {
  backgroundColor: "#ffffff",
  transition: "background-color 0.2s",
  cursor: "default",
};

const oddRow = {
  backgroundColor: "#f9fafb",
  transition: "background-color 0.2s",
  cursor: "default",
};

// Hover effect for rows
tableStyle.tbody = {
  tr: {
    hover: {
      backgroundColor: "#e0f2fe",
    },
  },
};

export default EmployeeInfoScreen;

