const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="side-logo">
         <img src="/darhub-logo.png" alt="Darhub Logo" />
      </div>

      <ul>
        <li>Dashboard</li>
        <li className="active">My Drones</li>
        <li>Reports</li>
        <li>Settings</li>
      </ul>
    </div>
  );
};

export default Sidebar;
