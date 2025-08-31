// src/App.js
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Screens
import HomeScreen from "./screens/HomeScreen";
import RoleSelectScreen from "./screens/RoleSelectScreen";
import LoginScreen from "./screens/LoginScreen";
import ForgotPasswordScreen from "./screens/ForgotPasswordScreen";
import OTPVerificationScreen from "./screens/OTPVerificationScreen";
import RegisterScreen from "./screens/RegisterScreen";
import ManagerDashboardScreen from "./screens/ManagerDashboardScreen";
import EmployeeDashboardScreen from "./screens/EmployeeDashboardScreen";
import EmployeeSetUpScreen from "./screens/EmployeeSetUpScreen";
import EmployeeFairsDoneScreen from "./screens/EmployeeFairsDoneScreen";
import EmployeeFairsInProgressScreen from "./screens/EmployeeFairsInProgressScreen";
import ManagerFairsInProgressScreen from "./screens/ManagerFairsInProgressScreen";
import EmployeeInfoScreen from "./screens/EmployeeInfoScreen"; // ✅ Employee Info page

function App() {
  // Global employee list
  const [employees, setEmployees] = useState([]);

  // Add new employee from EmployeeSetUpScreen
  const addEmployee = (employee) => {
    setEmployees((prev) => [...prev, { id: Date.now(), ...employee }]);
  };

  return (
    <Router>
      <Routes>
        {/* Public Screens */}
        <Route path="/" element={<HomeScreen />} />
        <Route path="/role" element={<RoleSelectScreen />} />
        <Route path="/login" element={<LoginScreen />} />

        {/* ✅ Special Manager Login */}
        <Route path="/login/manager" element={<LoginScreen role="manager" />} />
        <Route path="/login/employee" element={<LoginScreen role="employee" />} />
        <Route path="/forgot-password" element={<ForgotPasswordScreen />} />
        <Route path="/forgot-password/otp" element={<OTPVerificationScreen />} />
        <Route path="/register" element={<RegisterScreen />} />

        {/* Manager & Employee Dashboards */}
        <Route path="/dashboard/manager" element={<ManagerDashboardScreen />} />
        <Route path="/dashboard/employee" element={<EmployeeDashboardScreen />} />

        {/* Employee setup screen */}
        <Route
          path="/employee-setup"
          element={<EmployeeSetUpScreen addEmployee={addEmployee} />}
        />
        <Route
          path="/manager-fairs-in-progress"
          element={<ManagerFairsInProgressScreen />}
        />
        <Route path="/employee-info" element={<EmployeeInfoScreen />} />
        <Route path="/employee-fairs-done" element={<EmployeeFairsDoneScreen />} />
        <Route
          path="/employee-fairs-in-progress"
          element={<EmployeeFairsInProgressScreen />}
        />
      </Routes>
    </Router>
  );
}

export default App;
