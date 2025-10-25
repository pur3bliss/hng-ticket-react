import React from "react";
import { Navigate } from "react-router-dom";
import { getSession } from "../services/auth";

export default function ProtectedRoute({ children }){
  const session = getSession();
  if(!session?.token){
    // session expired or not present
    return <Navigate to="/auth/login" replace />;
  }
  return children;
}
