import { useNavigate } from "react-router-dom";

const Sidebar = ({ activePage, sidebarOpen, setSidebarOpen }) => {
  const navigate = useNavigate();

  return (
    <>
      {/* 🔥 Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
        />
      )}

      <div
        className={`
          fixed md:static top-0 left-0
          h-full w-[230px]
          bg-[#143d65] text-white
          pt-5 pb-5 pr-5
          z-50
          transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >

        {/* Close Button (Mobile Only) */}
        <div className="flex justify-end px-4 mb-4 md:hidden">
          <button 
            onClick={() => setSidebarOpen(false)}
            className="text-xl"
          >
            ✕
          </button>
        </div>

        {/* Logo */}
        <div className="mb-[22px] pl-[10px]">
          <img
            src="/darhub-logo.png"
            alt="Darhub Logo"
            className="h-[40px]"
          />
        </div>

        {/* Menu */}
        <ul className="list-none space-y-[4px]">

          {/* Dashboard */}
          <li
            onClick={() => {
              navigate("/");
              setSidebarOpen(false);
            }}
            className={`flex items-center w-full h-[45px] rounded-lg text-[15px] font-medium cursor-pointer transition-all duration-300 pl-[22px] hover:bg-white/15 hover:pl-[28px] ${
              activePage === "dashboard" ? "bg-[#2563eb]" : ""
            }`}
          >
            Dashboard
          </li>

          {/* My Drones */}
          <li
            onClick={() => {
              navigate("/drones");
              setSidebarOpen(false);
            }}
            className={`flex items-center h-[45px] rounded-lg text-[15px] font-medium cursor-pointer transition-all duration-300 pl-[22px] hover:bg-white/15 hover:pl-[28px] ${
              activePage === "list" ? "bg-[#2563eb]" : ""
            }`}
          >
            My Drones
          </li>

          {/* Reports */}
          <li className="flex items-center h-[45px] rounded-lg text-[15px] font-medium cursor-pointer transition-all duration-300 pl-[22px] hover:bg-white/15 hover:pl-[28px]">
            Reports
          </li>

          {/* Locations */}
          <li
            onClick={() => {
              navigate("/locations");
              setSidebarOpen(false);
            }}
            className={`flex items-center h-[45px] rounded-lg text-[15px] font-medium cursor-pointer transition-all duration-300 pl-[22px] hover:bg-white/15 hover:pl-[28px] ${
              activePage === "locations" ? "bg-[#2563eb]" : ""
            }`}
          >
            Locations
          </li>

          {/* Settings */}
          <li className="flex items-center h-[45px] rounded-lg text-[15px] font-medium cursor-pointer transition-all duration-300 pl-[22px] hover:bg-white/15 hover:pl-[28px]">
            Settings
          </li>

        </ul>
      </div>
    </>
  );
};

export default Sidebar;