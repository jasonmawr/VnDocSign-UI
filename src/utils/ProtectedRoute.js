import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ element }) {
  const token = localStorage.getItem("access_token");
  return token ? element : <Navigate to="/user-pages/login" replace />;
}
