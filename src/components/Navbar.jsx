const Navbar = ({ onAdd }) => {
  return (
    <div className="navbar">
      <div className="navbar-logo">
      <img src="/darhub-logo.png" alt="Darhub Logo" />
    </div>


      <div className="nav-actions">
        <button className="btn-outline">Manage Models</button>
        <button className="btn-primary" onClick={onAdd}>
          + Add New
        </button>
      </div>
    </div>
  );
};

export default Navbar;
