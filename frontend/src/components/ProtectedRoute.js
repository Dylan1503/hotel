import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const admin = JSON.parse(localStorage.getItem("admin")); // récupère le JSON
  return admin ? children : <Navigate to="/admin" />;
};

export default ProtectedRoute;
