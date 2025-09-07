import React from "react";
import { Link } from "react-router-dom"; // ✅ use from react-router-dom

export default function Navbar() {
  return (
    <div style={{ background: "#333", padding: "10px" }}>
      <h1 style={{ color: "white" }}>Yummify</h1>
      <nav>
        <Link to="/" style={{ margin: "10px", color: "white" }}>Home</Link>
        <Link to="/admin" style={{ margin: "10px", color: "white" }}>Admin</Link>
        <Link to="/resturants" style={{ margin: "10px", color: "white" }}>Resturants</Link>
        <Link to="/dishs" style={{ margin: "10px", color: "white" }}>Dishs</Link>
      </nav>
    </div>
  );
}
