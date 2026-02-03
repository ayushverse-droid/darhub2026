import { useState } from "react";
import dronesData from "../data/drones";
import DroneCard from "../components/DroneCard";
import Navbar from "../components/Navbar";
import DroneModal from "../components/DroneModal";

const MyDrones = () => {
  const [drones, setDrones] = useState(dronesData);
  const [showModal, setShowModal] = useState(false);
  const [editDrone, setEditDrone] = useState(null);

  const handleAdd = () => {
    setEditDrone(null);
    setShowModal(true);
  };

  const handleEdit = (drone) => {
    setEditDrone(drone);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this drone?")) {
      setDrones(drones.filter(d => d.id !== id));
    }
  };

  const handleSave = (drone) => {
    if (editDrone) {
      setDrones(drones.map(d => d.id === editDrone.id ? { ...drone, id: d.id } : d));
    } else {
      setDrones([...drones, { ...drone, id: Date.now() }]);
    }
    setShowModal(false);
  };

  return (
    <div className="content">
      <Navbar onAdd={handleAdd} />

      <div className="drone-grid">
        {drones.map((drone) => (
          <DroneCard
            key={drone.id}
            drone={drone}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {showModal && (
        <DroneModal
          drone={editDrone}
          onClose={() => setShowModal(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

export default MyDrones;
