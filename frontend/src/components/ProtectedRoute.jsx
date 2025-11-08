// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, type = "user" }) => {
  const token = localStorage.getItem("token");
  const adminAuth = localStorage.getItem("adminAuth");
  const userAuth = localStorage.getItem("userAuth");

  const isValidAuth = (authData) => {
    if (!authData) return false;
    try {
      const data = JSON.parse(authData);
      const now = Date.now();
      return data.timestamp && now - data.timestamp < 24 * 60 * 60 * 1000;
    } catch {
      return false;
    }
  };

  if (type === "admin") {
    if (!token || !isValidAuth(adminAuth)) {
      localStorage.removeItem("token");
      localStorage.removeItem("adminAuth");
      return <Navigate to="/admin/login" replace />;
    }
  } else {
    if (!token || !isValidAuth(userAuth)) {
      localStorage.removeItem("token");
      localStorage.removeItem("userAuth");
      return <Navigate to="/login" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
