import React from "react";
import { Navigate } from "react-router-dom";

function PrivetAdminRout({ children }: { children: React.ReactNode }) {
  const storedUserData = localStorage.getItem("role");
  let userData: boolean | null = null;

  storedUserData === "true" ? (userData = true) : (userData = false);
  if (storedUserData) {
    userData = JSON.parse(storedUserData);
  }
  console.log("storedUserData val", storedUserData);
  return storedUserData === "true" ? (
    <>{children}</>
  ) : (
    <Navigate to="/ioSocket" />
  );
}
export default PrivetAdminRout;
