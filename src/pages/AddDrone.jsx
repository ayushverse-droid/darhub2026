import { useState, useRef } from "react";
import { createDrone } from "../services/droneService";
import { droneEnums } from "../constants/droneEnums";

const AddDrone = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState("basic");
  const tabRef = useRef();

  const scrollTabs = (dir) => {
    if (!tabRef.current) return;
    const amount = 200;
    tabRef.current.scrollLeft += dir === "left" ? -amount : amount;
  };

  const [formData, setFormData] = useState({
    owner_id: "",
    model: "",
    name: "",
    range: "",
    speed: "",
    weight: "",
    state: "",
    district: "",
    panchayat: "",
    drone_arms: [],
    drone_propellers: [],
    drone_batteries: [],
    drone_chargers: [],
    drone_controllers: [],
    drone_landing_gears: [],
    drone_motors: [],
    drone_nozzels: [],
    drone_nut_bolts: [],
    drone_pipes: []
  });

  const stateDistrictMap = {
    "West Bengal": ["Kolkata", "Howrah"],
    Bihar: ["Patna", "Gaya"],
    Jharkhand: ["Ranchi", "Dhanbad"]
  };

  const sectionTemplate = {
    drone_arms: { master_arm_id: "", count: "" },
    drone_propellers: { master_propeller_id: "", count: "" },
    drone_batteries: { master_battery_id: "", count: "" },
    drone_chargers: { master_charger_id: "", is_charger_cable: false, ischarger_pcable: false },
    drone_controllers: { transmitter_id: "", receiver_id: "" },
    drone_landing_gears: { master_landing_gear_id: "", count: "" },
    drone_motors: { master_motor_id: "", count: "" },
    drone_nozzels: { master_nozzel_id: "", count: "" },
    drone_nut_bolts: { master_bolt_id: "", master_nut_id: "", count: "" },
    drone_pipes: { master_pipe_id: "", count: "" }
  };

  const tabs = ["basic", "address", ...Object.keys(sectionTemplate)];

  const handleChange = (e) => {
    if (e.target.name === "state") {
      setFormData({ ...formData, state: e.target.value, district: "" });
      return;
    }
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addRow = (key) => {
    setFormData({ ...formData, [key]: [...formData[key], { ...sectionTemplate[key] }] });
  };

  const handleArrayChange = (key, index, field, value) => {
    const updated = [...formData[key]];
    if (value === "true") value = true;
    if (value === "false") value = false;
    updated[index][field] = value;
    setFormData({ ...formData, [key]: updated });
  };

  const convertArrayNumbers = (arr) => {
    return arr.map(item => {
      const newItem = {};
      Object.keys(item).forEach(key => {
        if (item[key] === "") return;
        newItem[key] = !isNaN(item[key]) && typeof item[key] === "string" ? Number(item[key]) : item[key];
      });
      return newItem;
    });
  };

  const handleSubmit = async () => {
    if (!formData.owner_id || !formData.model || !formData.name) {
      alert("Owner ID, Model and Name required");
      return;
    }

    const payload = {
      ...formData,
      owner_id: Number(formData.owner_id),
      drone_arms: convertArrayNumbers(formData.drone_arms),
      drone_propellers: convertArrayNumbers(formData.drone_propellers),
      drone_batteries: convertArrayNumbers(formData.drone_batteries),
      drone_chargers: convertArrayNumbers(formData.drone_chargers),
      drone_controllers: convertArrayNumbers(formData.drone_controllers),
      drone_landing_gears: convertArrayNumbers(formData.drone_landing_gears),
      drone_motors: convertArrayNumbers(formData.drone_motors),
      drone_nozzels: convertArrayNumbers(formData.drone_nozzels),
      drone_nut_bolts: convertArrayNumbers(formData.drone_nut_bolts),
      drone_pipes: convertArrayNumbers(formData.drone_pipes)
    };

    try {
      const res = await createDrone(payload);
      alert(res.data.message);
      onClose();
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg max-w-6xl mx-auto mt-6">
      <h2 className="text-2xl font-semibold mb-6 text-center sm:text-left">Add Drone</h2>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto">
        <button
          className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition flex-shrink-0"
          onClick={() => scrollTabs("left")}
        >
          &lt;
        </button>

        <div
          className="flex gap-2 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 flex-1"
          ref={tabRef}
        >
          {tabs.map(tab => (
            <button
              key={tab}
              className={`flex-shrink-0 px-4 py-2 rounded-lg font-medium transition whitespace-nowrap ${
                activeTab === tab
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.replaceAll("_", " ").toUpperCase()}
            </button>
          ))}
        </div>

        <button
          className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition flex-shrink-0"
          onClick={() => scrollTabs("right")}
        >
          &gt;
        </button>
      </div>

      {/* Basic Tab */}
      {activeTab === "basic" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {["owner_id", "model", "name", "range", "speed", "weight"].map(field => (
            <input
              key={field}
              name={field}
              placeholder={field.replaceAll("_", " ").toUpperCase()}
              value={formData[field]}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none transition transform hover:scale-102"
            />
          ))}
        </div>
      )}

      {/* Address Tab */}
      {activeTab === "address" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <select
            name="state"
            value={formData.state}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none transition transform hover:scale-102"
          >
            <option value="">Select State</option>
            {Object.keys(stateDistrictMap).map(state => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>

          <select
            name="district"
            value={formData.district}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none transition transform hover:scale-102"
          >
            <option value="">Select District</option>
            {formData.state &&
              stateDistrictMap[formData.state].map(district => (
                <option key={district} value={district}>{district}</option>
              ))}
          </select>

          <input
            name="panchayat"
            placeholder="Panchayat"
            value={formData.panchayat}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none transition transform hover:scale-102"
          />
        </div>
      )}

      {/* Component Tabs */}
      {tabs.map(tab => {
        if (tab === "basic" || tab === "address") return null;
        return activeTab === tab && (
          <div key={tab} className="mt-4">
            <button
              className="mb-3 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
              onClick={() => addRow(tab)}
            >
              + Add {tab.replaceAll("drone_", "").toUpperCase()}
            </button>

            {formData[tab].map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-lg mb-3 border border-gray-200 transition hover:shadow-lg hover:translate-y-[-2px]"
              >
                {Object.keys(item).map(field => {
                  if (droneEnums[field]) {
                    return (
                      <select
                        key={field}
                        value={item[field]}
                        onChange={(e) => handleArrayChange(tab, index, field, e.target.value)}
                        className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none transition transform hover:scale-102"
                      >
                        <option value="">Select {field.replaceAll("_", " ")}</option>
                        {droneEnums[field].map(opt => (
                          <option key={opt.id} value={opt.id}>{opt.name}</option>
                        ))}
                      </select>
                    );
                  }

                  if (typeof item[field] === "boolean") {
                    return (
                      <select
                        key={field}
                        value={String(item[field])}
                        onChange={(e) => handleArrayChange(tab, index, field, e.target.value)}
                        className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none transition transform hover:scale-102"
                      >
                        <option value="true">Yes</option>
                        <option value="false">No</option>
                      </select>
                    );
                  }

                  return (
                    <input
                      key={field}
                      placeholder={field.replaceAll("_", " ").toUpperCase()}
                      value={item[field]}
                      onChange={(e) => handleArrayChange(tab, index, field, e.target.value)}
                      className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none transition transform hover:scale-102"
                    />
                  );
                })}
              </div>
            ))}
          </div>
        );
      })}

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default AddDrone;