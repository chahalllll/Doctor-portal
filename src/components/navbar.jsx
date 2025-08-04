// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Dashboard</Link> |{" "}
      <Link to="/appointments">Appointments</Link> |{" "}
      <Link to="/chat">Chat</Link> |{" "}
      <Link to="/consultation">Consultation</Link> |{" "}
      <Link to="/profile">Profile</Link> |{" "}
      <Link to="/schedule">Schedule</Link> |{" "}
      <Link to="/wallet">Wallet</Link> |{" "}
      <Link to="/affiliate">Affiliate</Link>
    </nav>
  );
}

export default Navbar;
