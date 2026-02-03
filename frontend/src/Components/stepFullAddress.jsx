export default function StepFullAddress({ address, onChange, onContinue }) {
  return (
    <div className="space-y-3">
      <h2 className="text-sm font-medium text-gray-700">
        Enter full address
      </h2>

      {/* VILLAGE */}
      <input
        type="text"
        placeholder="Village"
        value={address.village}
        onChange={(e) =>
          onChange({ ...address, village: e.target.value })
        }
        className="w-full p-3 border rounded-xl"
      />

      {/* ADDRESS LINE 1 */}
      <input
        type="text"
        placeholder="Address line 1"
        value={address.address1}
        onChange={(e) =>
          onChange({ ...address, address1: e.target.value })
        }
        className="w-full p-3 border rounded-xl"
      />

      {/* ADDRESS LINE 2 */}
      <input
        type="text"
        placeholder="Address line 2"
        value={address.address2}
        onChange={(e) =>
          onChange({ ...address, address2: e.target.value })
        }
        className="w-full p-3 border rounded-xl"
      />

      <button
        onClick={onContinue}
        className="w-full bg-blue-600 text-white py-3 rounded-xl"
      >
        Continue
      </button>
    </div>
  );
}
