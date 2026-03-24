import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import MyDrones from "./pages/MyDrones";
import AddDrone from "./pages/AddDrone";
import Dashboard from "./pages/Dashboard";
import Locations from "./pages/Locations";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // 🔥 activePage derive from URL (UI same rahega)
  const getActivePage = () => {
    if (location.pathname === "/") return "dashboard";
    if (location.pathname === "/drones") return "list";
    if (location.pathname === "/locations") return "locations";
    if (location.pathname === "/add") return "add";
  };

  const activePage = getActivePage();

  return (
    <div className="flex h-screen font-inter overflow-hidden">

      <Sidebar
        activePage={activePage}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="flex-1 flex flex-col bg-[#f5f7fa] overflow-hidden">

        <Navbar
          activePage={activePage}
          setSidebarOpen={setSidebarOpen}
        />

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 w-full">

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/drones" element={<MyDrones />} />
            <Route path="/locations" element={<Locations />} />
            <Route path="/add" element={<AddDrone />} />
          </Routes>

        </div>
      </div>
    </div>
  );
}

export default App;