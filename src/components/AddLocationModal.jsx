import { useState } from "react";
import { motion } from "framer-motion";

const AddLocationModal = ({ isOpen, onClose }) => {
  const [form, setForm] = useState({
    panchayat: "",
    block: "",
    district: "",
    state: "",
    useCurrent: false,
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Saved Data:", form);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white w-full max-w-xl rounded-3xl shadow-2xl p-6 sm:p-8"
      >
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold">
              Add New Location
            </h2>
            <p className="text-sm text-gray-500">
              Enter location details carefully
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-black text-lg"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Grid Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <input
              type="text"
              name="panchayat"
              placeholder="Panchayat"
              value={form.panchayat}
              onChange={handleChange}
              className="border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none transition"
            />

            <input
              type="text"
              name="block"
              placeholder="Block"
              value={form.block}
              onChange={handleChange}
              className="border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none transition"
            />

            <input
              type="text"
              name="district"
              placeholder="District"
              value={form.district}
              onChange={handleChange}
              className="border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none transition"
            />

            <input
              type="text"
              name="state"
              placeholder="State"
              value={form.state}
              onChange={handleChange}
              className="border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none transition"
            />

          </div>

          {/* Current Location Toggle */}
          <div className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
            <span className="text-sm text-gray-600">Use My Current Location</span>
            <input
              type="checkbox"
              name="useCurrent"
              checked={form.useCurrent}
              onChange={handleChange}
              className="w-5 h-5 cursor-pointer"
            />
          </div>

          {/* Map Box */}
          <div className="w-full h-44 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center text-gray-500 text-sm shadow-inner">
            Drag Map to Select Location
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-xl border text-gray-600 hover:bg-gray-100 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg transition"
            >
              Save Location
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default AddLocationModal;