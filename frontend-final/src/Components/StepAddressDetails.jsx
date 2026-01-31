export default function StepAddressDetails({ address, onChange, onContinue }) {
  return (
    <div className="space-y-3">
      <div>
        <label className="text-xs text-gray-600">Village</label>
        <input
          type="text"
          value={address.village}
          onChange={(e) =>
            onChange({ ...address, village: e.target.value })
          }
          className="w-full border rounded-lg px-3 py-2 text-sm"
          placeholder="Enter village"
        />
      </div>

      <div>
        <label className="text-xs text-gray-600">Address Line 1</label>
        <input
          type="text"
          value={address.address1}
          onChange={(e) =>
            onChange({ ...address, address1: e.target.value })
          }
          className="w-full border rounded-lg px-3 py-2 text-sm"
          placeholder="House no, street"
        />
      </div>

      <div>
        <label className="text-xs text-gray-600">Address Line 2</label>
        <input
          type="text"
          value={address.address2}
          onChange={(e) =>
            onChange({ ...address, address2: e.target.value })
          }
          className="w-full border rounded-lg px-3 py-2 text-sm"
          placeholder="Landmark (optional)"
        />
      </div>

      <button
        onClick={onContinue}
        className="mt-3 w-full bg-blue-600 text-white py-3 rounded-xl"
      >
        Continue
      </button>
    </div>
  );
}
