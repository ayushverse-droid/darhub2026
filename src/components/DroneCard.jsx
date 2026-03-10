import { useState } from "react";
import { FiMoreVertical, FiEdit2, FiTrash2 } from "react-icons/fi";

const DroneCard = ({ drone, onEdit, onDelete }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="drone-card">

      {/* Image */}
      <div className="card-image">
        <img
          src={drone.image ? drone.image : "/drone-placeholder.png"}
          alt="drone"
        />
      </div>

      {/* Header */}
      <div className="card-header">
        <h4>{drone.type}</h4>

        <div className="menu-wrapper">
          <FiMoreVertical
            className="menu-dots"
            onClick={() => setMenuOpen(!menuOpen)}
          />

          {menuOpen && (
            <div className="menu-dropdown">

              <button
                onClick={() => {
                  onEdit(drone);
                  setMenuOpen(false);
                }}
              >
                <FiEdit2 /> Edit
              </button>

              <button
                className="danger"
                onClick={() => onDelete(drone.id)}
              >
                <FiTrash2 /> Delete
              </button>

            </div>
          )}
        </div>
      </div>

      {/* Location */}
      <p className="location">{drone.location}</p>

      {/* Basic Info */}
      <div className="card-grid">
        <div>
          <small>Manufacturer</small>
          <p>{drone.manufacturer}</p>
        </div>

        <div>
          <small>UIN</small>
          <p>{drone.uin}</p>
        </div>
      </div>

      {/* Hover Details */}
      <div className="hover-details">
        <p><b>Model:</b> {drone.model}</p>
        <p><b>Service:</b> {drone.service}</p>
        <p><b>Battery:</b> {drone.battery}</p>
        <p><b>Endurance:</b> {drone.endurance}</p>
        <p><b>Tank:</b> {drone.tank}</p>
        <p><b>Certified:</b> {drone.certified}</p>
      </div>

    </div>
  );
};

export default DroneCard;
