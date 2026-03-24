import { useState, useEffect } from "react";

const DroneModal = ({ drone, onClose, onSave }) => {

  const emptyForm = {
    id: null,
    type: "",
    location: "",
    manufacturer: "",
    uin: "",
    model: "",
    service: "",
    battery: "",
    endurance: "",
    tank: "",
    certified: "",
    image: ""
  };

  const [formData, setFormData] = useState(emptyForm);

  // ✅ EDIT / ADD RESET
  useEffect(() => {
    if (drone) {
      setFormData(drone);
    } else {
      setFormData(emptyForm);
    }
  }, [drone]);

  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // IMAGE UPLOAD
  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setFormData({ ...formData, image: imageUrl });
    }
  };

  // SAVE
  const handleSubmit = () => {
    onSave(formData);
  };

  return (
    <div className="modal-overlay">
      <div className="modal">

        <h3>{drone ? "Update Drone" : "Add Drone"}</h3>

        <div className="modal-grid">

          <input name="type" placeholder="Type"
            value={formData.type} onChange={handleChange} />

          <input name="location" placeholder="Location"
            value={formData.location} onChange={handleChange} />

          <input name="manufacturer" placeholder="Manufacturer"
            value={formData.manufacturer} onChange={handleChange} />

          <input name="uin" placeholder="UIN"
            value={formData.uin} onChange={handleChange} />

          <input name="model" placeholder="Model"
            value={formData.model} onChange={handleChange} />

          <input name="service" placeholder="Service"
            value={formData.service} onChange={handleChange} />

          <input name="battery" placeholder="Battery"
            value={formData.battery} onChange={handleChange} />

          <input name="endurance" placeholder="Endurance"
            value={formData.endurance} onChange={handleChange} />

          <input name="tank" placeholder="Tank"
            value={formData.tank} onChange={handleChange} />

          <input name="certified" placeholder="Certified"
            value={formData.certified} onChange={handleChange} />

          <input type="file" accept="image/*" onChange={handleImageUpload} />

        </div>

        {formData.image && (
          <img
            src={formData.image}
            alt="preview"
            className="preview-image"
          />
        )}

        <div className="modal-actions">
          <button onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={handleSubmit}>
            Save
          </button>
        </div>

      </div>
    </div>
  );
};

export default DroneModal;