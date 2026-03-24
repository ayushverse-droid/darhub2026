import { useState } from "react";
import LocationCard from "../components/LocationCard";
import AddLocationModal from "../components/AddLocationModal";

const locations = [
  {
    id: 1,
    name: "Bargarh",
    address: "238B, Ambedkar Bargarh, Odisha",
    status: "Active",
    map: "/map1.jpg",
    orders: 0,
    pilots: 0,
    drones: 1,
  },
  {
    id: 2,
    name: "Bhubaneswar",
    address: "Bhubaneswar, Odisha, India",
    status: "Active",
    map: "/map2.jpg",
    orders: 0,
    pilots: 0,
    drones: 1,
  },
  {
    id: 3,
    name: "Sambalpur",
    address: "Sambalpur, Odisha, India",
    status: "Inactive",
    map: "/map3.jpg",
    orders: 0,
    pilots: 0,
    drones: 0,
  },
];

const Locations = () => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <div className="w-full">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold">
          My Locations (03)
        </h2>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">

          <input
            type="text"
            placeholder="Search Location"
            className="border rounded-lg px-3 py-2 text-sm w-full sm:w-[200px]"
          />

          <button
            onClick={() => setOpenModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            + Add New
          </button>

        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {locations.map((loc) => (
          <LocationCard key={loc.id} location={loc} />
        ))}
      </div>

      {/* Modal */}
      <AddLocationModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
      />

    </div>
  );
};

export default Locations;