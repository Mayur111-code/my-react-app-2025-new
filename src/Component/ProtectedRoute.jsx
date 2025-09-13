// src/Component/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { getSession } from "../Utils/Auth";

const ProtectedRoute = ({ children }) => {
  const user = getSession(); // check if user is logged in
  if (!user) {
    // not logged in → redirect to login
    return <Navigate to="/login" replace />;
  }
  return children; // logged in → show the page
};

export default ProtectedRoute;
