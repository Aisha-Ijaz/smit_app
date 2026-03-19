import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        display: "flex", alignItems: "center",
        justifyContent: "center", minHeight: "100vh"
      }}>
        <div style={{
          width: 40, height: 40,
          border: "4px solid #d4e6da",
          borderTopColor: "#1a7a4c",
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite"
        }}></div>
        <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
      </div>
    );
  }

  return user ? children : <Navigate to="/login" replace />;
}