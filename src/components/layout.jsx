// File: src/components/Layout.jsx
import { useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './navbar';

const Layout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false); // state lifted here

  return (
    <div className="flex">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <div
        className={`transition-all duration-300 ${
          collapsed ? 'ml-20' : 'ml-64'
        } flex-1 min-h-screen bg-gray-50`}
      >
        <Navbar />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
