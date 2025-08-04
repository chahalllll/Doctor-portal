import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";

// Pages
import Dashboard from "./pages/Dashboard";
import Appointments from "./pages/Appointments";
import Chat from "./pages/Chat";
import Consultation from "./pages/Consultation";
import Profile from "./pages/Profile";
import Schedule from "./pages/Schedule";
import Wallet from "./pages/Wallet";
import Affiliate from "./pages/Affiliate";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Router>
      <div style={{ display: "flex" }}>
        <Sidebar />
        <div style={{ marginLeft: "220px", padding: "20px", width: "100%" }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/consultation" element={<Consultation />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/affiliate" element={<Affiliate />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

