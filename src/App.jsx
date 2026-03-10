
// App.jsx
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import MyDrones from "./pages/MyDrones";
import AddDrone from "./pages/AddDrone";
import Dashboard from "./pages/Dashboard";
import Locations from "./pages/Locations";   // ⭐ NEW IMPORT

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen font-inter overflow-hidden">

      {/* Sidebar */}
      <Sidebar
        setActivePage={setActivePage}
        activePage={activePage}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-[#f5f7fa] overflow-hidden">

        {/* Navbar */}
        <Navbar
          activePage={activePage}
          onAdd={() => setActivePage("add")}
          setSidebarOpen={setSidebarOpen}
        />

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 w-full">

          {activePage === "dashboard" && <Dashboard />}

          {activePage === "list" && <MyDrones />}

          {/* ⭐ NEW LOCATIONS PAGE */}
          {activePage === "locations" && <Locations />}

          {activePage === "add" && (
            <div className="w-full max-w-full">
              <AddDrone onClose={() => setActivePage("list")} />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default App;

