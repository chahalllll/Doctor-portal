import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css"; // optional if you're using custom CSS

const links = [
  { path: "/", label: "Dashboard" },
  { path: "/appointments", label: "Appointments" },
  { path: "/chat", label: "Chat" },
  { path: "/consultation", label: "Consultation" },
  { path: "/profile", label: "Profile" },
  { path: "/schedule", label: "Schedule" },
  { path: "/wallet", label: "Wallet" },
  { path: "/affiliate", label: "Affiliate" },
];

function Sidebar() {
  const location = useLocation();

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Doctor Portal</h2>
      <nav>
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`sidebar-link ${
              location.pathname === link.path ? "active" : ""
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

export default Sidebar;

