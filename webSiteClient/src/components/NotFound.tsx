import React from "react";
import { Link } from "react-router-dom";
import "../css/NotFound.css";
function NotFound() {
  return (
    <div className="AllPageContainer">
      <div className="not-found-container">
        <h1>404 - Not Found</h1>
        <p>Sorry, the page you are looking for does not exist.</p>
        <Link to="/login">Go To Login</Link>
      </div>
    </div>
  );
}

export default NotFound;
