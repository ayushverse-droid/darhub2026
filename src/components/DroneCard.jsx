import { useState } from "react";

const DroneCard = ({ drone, onEdit, onDelete }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="drone-card">
      <div className="card-header">
        <h4>{drone.type}</h4>

        <div className="menu-wrapper">
          <span className="menu-dots" onClick={() => setOpen(!open)}>⋮</span>

          {open && (
            <div className="menu-dropdown">
              <button onClick={() => { onEdit(drone); setOpen(false); }}>
                ✏ Edit
              </button>
              <button className="danger" onClick={() => onDelete(drone.id)}>
                🗑 Delete
              </button>
            </div>
          )}
        </div>
      </div>

      <p className="location">{drone.location}</p>

      <div className="card-grid">
        <div>
          <small>Manufacturer</small>
          <p>{drone.manufacturer}</p>
        </div>
        <div>
          <small>UIN</small>
          <p>{drone.uin}</p>
        </div>
        <div>
          <small>Model</small>
          <p>{drone.model}</p>
        </div>
        <div>
          <small>Service</small>
          <p>{drone.service}</p>
        </div>
      </div>
    </div>
  );
};

export default DroneCard;
