// Navbar.jsx
import React from "react";

const Navbar = ({ onAdd, activePage, setSidebarOpen }) => {
  return (
    <div className="flex items-center justify-between bg-white px-4 md:px-6 py-2 md:py-4 shadow-sm rounded-lg">

      {/* LEFT SECTION */}
      <div className="flex items-center gap-3">
        {/* Hamburger - Mobile Only */}
        <button
          onClick={() => setSidebarOpen(true)}
          className="md:hidden text-2xl"
        >
          ☰
        </button>

        <img
          src="/darhub-logo.png"
          alt="Darhub Logo"
          className="h-8 md:h-10"
        />
      </div>

      {/* RIGHT SECTION */}
      <div className="flex flex-1 md:flex-none items-center gap-2 justify-end md:justify-end flex-wrap md:flex-nowrap">

        {/* Dashboard profile */}
        {activePage === "dashboard" && (
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-gray-300 rounded-full"></div>
            <span className="font-medium">Rajendra</span>
          </div>
        )}

        {/* Other pages buttons */}
        {activePage !== "dashboard" && (
          <div className="flex gap-2 w-full md:w-auto justify-center md:justify-end flex-nowrap">

            {/* Manage Models Button */}
            <button className="flex-1 md:flex-none px-2 md:px-3 py-1 md:py-2 h-8 md:h-10 text-xs md:text-sm border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition flex items-center justify-center whitespace-nowrap">
              Manage Models
            </button>

            {/* Add New Button */}
            <button 
              onClick={onAdd}
              className="flex-1 md:flex-none px-2 md:px-3 py-1 md:py-2 h-8 md:h-10 text-xs md:text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center justify-center whitespace-nowrap"
            >
              + Add New
            </button>

          </div>
        )}

      </div>

    </div>
  );
};

export default Navbar;