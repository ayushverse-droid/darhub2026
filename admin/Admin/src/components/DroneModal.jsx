import { useState, useEffect } from "react";

const DroneModal = ({ drone, onClose, onSave }) => {
  const [form, setForm] = useState({
    type: "",
    manufacturer: "",
    model: "",
    battery: "",
    endurance: "",
    tank: "",
    certified: "Yes",
    location: "",
    uin: "",
    service: ""
  });

  useEffect(() => {
    if (drone) setForm(drone);
  }, [drone]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{drone ? "Edit Model" : "Add Drone"}</h3>

        <div className="modal-grid">
          <input name="model" placeholder="Model Name" value={form.model} onChange={handleChange} />
          <input name="manufacturer" placeholder="Manufacturer" value={form.manufacturer} onChange={handleChange} />
          <input name="type" placeholder="Type" value={form.type} onChange={handleChange} />
          <input name="battery" placeholder="Battery (mAh)" value={form.battery} onChange={handleChange} />
          <input name="endurance" placeholder="Endurance (min)" value={form.endurance} onChange={handleChange} />
          <input name="tank" placeholder="Tank Capacity" value={form.tank} onChange={handleChange} />
          <input name="uin" placeholder="UIN" value={form.uin} onChange={handleChange} />
          <input name="location" placeholder="Location" value={form.location} onChange={handleChange} />
          <input name="service" placeholder="Service" value={form.service} onChange={handleChange} />
        </div>

        <div className="modal-actions">
          <button onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={() => onSave(form)}>
            {drone ? "Update" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DroneModal;
