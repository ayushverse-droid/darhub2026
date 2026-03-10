
const LocationCard = ({ location }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">

      {/* Map */}
      <img
        src={location.map}
        alt="map"
        className="w-full h-[140px] sm:h-[150px] md:h-[160px] object-cover"
      />

      <div className="p-4">

        {/* Title */}
        <div className="flex justify-between items-center">
          <h3 className="font-semibold text-sm sm:text-base">
            {location.name}
          </h3>

          <span
            className={`text-xs px-2 py-1 rounded ${
              location.status === "Active"
                ? "bg-green-100 text-green-600"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            {location.status}
          </span>
        </div>

        {/* Address */}
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          {location.address}
        </p>

        {/* Toggle */}
        <div className="flex items-center gap-2 mt-3 text-sm">
          <span>Disable</span>

          <input
            type="checkbox"
            defaultChecked={location.status === "Active"}
            className="cursor-pointer"
          />

          <span>Enable</span>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 mt-4 text-center border-t pt-3">

          <div>
            <p className="text-xs text-gray-500">Orders</p>
            <h4 className="text-sm sm:text-base">{location.orders}</h4>
          </div>

          <div>
            <p className="text-xs text-gray-500">Pilots</p>
            <h4 className="text-sm sm:text-base">{location.pilots}</h4>
          </div>

          <div>
            <p className="text-xs text-gray-500">Drones</p>
            <h4 className="text-sm sm:text-base">{location.drones}</h4>
          </div>

        </div>

      </div>
    </div>
  );
};

export default LocationCard;

