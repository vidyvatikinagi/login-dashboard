// src/screens/OTPVerificationScreen.js
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function OTPVerificationScreen() {
  const [otp, setOtp] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const { employeeId } = location.state || {};

  const containerStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    background: "linear-gradient(135deg, #e0f2fe, #f1f5f9)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const cardStyle = {
    background: "#ffffff",
    padding: "40px",
    borderRadius: "16px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
    width: "360px",
    textAlign: "center",
  };

  const titleStyle = {
    fontSize: "24px",
    color: "#0f172a",
    marginBottom: "8px",
  };

  const subtitleStyle = {
    fontSize: "14px",
    color: "#475569",
    marginBottom: "20px",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    border: "1px solid #cbd5e1",
    borderRadius: "10px",
    fontSize: "16px",
    textAlign: "center",
    outline: "none",
    transition: "0.2s",
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    margin: "12px 0",
    border: "none",
    borderRadius: "10px",
    backgroundColor: "#3b82f6",
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "background-color 0.2s",
  };

  const secondaryBtn = {
    ...buttonStyle,
    backgroundColor: "#64748b",
  };

  const handleVerifyOtp = () => {
    if (!otp) {
      alert("Please enter OTP");
      return;
    }

    alert(`✅ OTP verified! Password for Employee ID ${employeeId} is now changed.`);
    navigate("/login", { state: { role: "manager" } });
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>OTP Verification</h2>
        <p style={subtitleStyle}>
          Enter the OTP sent to Employee ID: <strong>{employeeId}</strong>
        </p>

        <input
          style={inputStyle}
          type="text"
          placeholder="Enter 6-digit OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        <button style={buttonStyle} onClick={handleVerifyOtp}>
          Verify OTP
        </button>
        <button style={secondaryBtn} onClick={() => navigate(-1)}>
          Back
        </button>
      </div>
    </div>
  );
}

export default OTPVerificationScreen;
