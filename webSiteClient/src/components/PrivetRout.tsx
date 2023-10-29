import React from 'react';
import { Navigate } from 'react-router-dom';

function PrivetRout({ children }: { children: React.ReactNode }) {
  const storedUserData = localStorage.getItem('name');
  let userData: string | null = null;
  if (storedUserData !== null) {
    userData = JSON.parse(storedUserData);
  }
  return storedUserData ? <>{children}</> : <Navigate to="/login" />;
}
export default PrivetRout;
