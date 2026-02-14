import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>404 - Page Not Found</h1>
      <p>Sorry, the page you are looking for does not exist.</p>
      <Link to="/">
        <button style={buttonStyle}>Back to Home</button>
      </Link>
    </div>
  );
}

const buttonStyle = {
  padding: "10px 15px",
  marginTop: "20px",
  cursor: "pointer",
};



