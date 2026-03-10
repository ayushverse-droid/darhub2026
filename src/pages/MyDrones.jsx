// MyDrones.jsx
import { useState } from "react";
import dronesData from "../data/drones";
import DroneModal from "../components/DroneModal";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

const MyDrones = ({ showModal, setShowModal }) => {
  const [drones, setDrones] = useState(dronesData);
  const [selectedDrone, setSelectedDrone] = useState(null);

  // SAVE
  const handleSave = (drone) => {
    if (drone.id) {
      setDrones(drones.map(d => (d.id === drone.id ? drone : d)));
    } else {
      drone.id = Date.now();
      setDrones([...drones, drone]);
    }
    setShowModal(false);
    setSelectedDrone(null);
  };

  // DELETE
  const handleDelete = (id) => {
    setDrones(drones.filter(d => d.id !== id));
  };

  return (
    <>
      <div className="overflow-x-auto w-full">
        <table className="min-w-max w-full table-auto bg-white rounded-lg shadow-sm divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              {["Type", "Location", "Manufacturer", "UIN", "Model", "Battery", "Actions"].map((header) => (
                <th
                  key={header}
                  className="px-2 sm:px-4 py-1 sm:py-2 text-left text-gray-700 font-medium text-xs sm:text-sm uppercase tracking-wider"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {drones.map(drone => (
              <tr key={drone.id} className="hover:bg-gray-50 transition">
                <td className="px-2 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm">{drone.type}</td>
                <td className="px-2 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm">{drone.location}</td>
                <td className="px-2 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm">{drone.manufacturer}</td>
                <td className="px-2 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm">{drone.uin}</td>
                <td className="px-2 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm">{drone.model}</td>
                <td className="px-2 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm">{drone.battery}</td>
                <td className="px-2 sm:px-4 py-1 sm:py-2 flex gap-2">
                  <FiEdit2
                    className="text-blue-600 cursor-pointer"
                    onClick={() => {
                      setSelectedDrone(drone);
                      setShowModal(true);
                    }}
                  />
                  <FiTrash2
                    className="text-red-600 cursor-pointer"
                    onClick={() => handleDelete(drone.id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {showModal && (
        <DroneModal
          drone={selectedDrone}
          onClose={() => setShowModal(false)}
          onSave={handleSave}
        />
      )}
    </>
  );
};

export default MyDrones;