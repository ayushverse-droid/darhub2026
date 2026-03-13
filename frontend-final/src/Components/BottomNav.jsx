import { NavLink } from "react-router-dom";

const tabs = [
  { to: "/", label: "Home", icon: "🏠" },
  { to: "/book-drone", label: "Book", icon: "👤" },
  { to: "/my-orders", label: "Orders", icon: "📅" },
  { to: "/order-dashboard", label: "Dashboard", icon: "🧰" },
  { to: "/more", label: "More", icon: "⋯" },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 inset-x-0 bg-white border-t">
      <div className="max-w-md mx-auto flex justify-between px-6 py-2">
        {tabs.map((tab) => (
          <NavLink
            key={tab.label}
            to={tab.to}
            className={({ isActive }) =>
              `flex flex-col items-center text-xs ${
                isActive ? "text-blue-600" : "text-gray-500"
              }`
            }
          >
            <span className="text-xl">{tab.icon}</span>
            {tab.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
