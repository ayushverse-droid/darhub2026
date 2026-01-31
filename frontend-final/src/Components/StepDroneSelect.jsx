import { useEffect, useState } from "react";
import { MOCK_DRONES } from "../mock/bookingMock";

export default function StepDroneSelect({ onSelected }) {
  const [selectedDrone, setSelectedDrone] = useState(null);

  useEffect(() => {
    if (MOCK_DRONES.length > 0) {
      const bestDrone = MOCK_DRONES[0];
      setSelectedDrone(bestDrone);
      onSelected(bestDrone.id);
    }
  }, []);

  if (!selectedDrone) {
    return (
      <p className="text-center text-gray-500 text-sm">
        🔍 Finding best available drone...
      </p>
    );
  }

  return (
    <div className="rounded-2xl border bg-white shadow-sm overflow-hidden">
      {/* Drone Image */}
      <div className="relative h-36 bg-gray-100">
        <img
          src={selectedDrone.image || "/drone-placeholder.png"}
          alt={selectedDrone.name}
          className="w-full h-full object-cover"
        />
        <span className="absolute top-2 right-2 bg-green-600 text-white text-[10px] px-2 py-1 rounded-full">
          Available
        </span>
      </div>

      {/* Drone Info */}
      <div className="p-4 space-y-3">
        <div className="text-center">
          <p className="text-sm font-semibold text-gray-800">
            {selectedDrone.name}
          </p>
          <p className="text-xs text-gray-500">
            Drone ID: {selectedDrone.id}
          </p>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-2">
            <span className="text-lg">🔋</span>
            <div>
              <p className="text-gray-500">Battery</p>
              <p className="font-medium text-gray-700">
                {selectedDrone.battery}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-2">
            <span className="text-lg">📡</span>
            <div>
              <p className="text-gray-500">Range</p>
              <p className="font-medium text-gray-700">
                {selectedDrone.range}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-[11px] text-gray-500 pt-1">
          Best drone automatically selected for your booking
        </div>
      </div>
    </div>
  );
}
