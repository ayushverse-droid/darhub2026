import { useEffect } from "react";

export default function StepAddress({
  address,                 // { state, district, block }
  onChange,                // function(updatedAddress)
  onContinue,

  states,
  districts,
  blocks,

  onStateSelect,
  onDistrictSelect,
  onBlockSelect,           // 🔥 ADD THIS

  districtLoading,
  blockLoading,
}) {
  // initialize empty address object if not present
  useEffect(() => {
    if (!address) {
      onChange({
        state: "",
        district: "",
        block: "",
      });
    }
  }, []);

  if (!address) return null;

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Add your address</h1>

      {/* STATE */}
      <div className="relative">
        <span className="absolute left-3 top-3">🗺️</span>
        <select
          value={address.state || ""}
          onChange={(e) => onStateSelect(Number(e.target.value))}
          className="w-full pl-10 pr-3 py-3 border rounded-xl"
        >
          <option value="">Select State</option>
          {states.map((st) => (
            <option key={st.id} value={st.id}>
              {st.state_name}
            </option>
          ))}
        </select>
      </div>

      {/* DISTRICT */}
      <div className="relative">
        <span className="absolute left-3 top-3">🏛️</span>
        <select
          value={address.district || ""}
          onChange={(e) => onDistrictSelect(Number(e.target.value))}
          disabled={!address.state}
          className="w-full pl-10 pr-3 py-3 border rounded-xl"
        >
          <option value="">
            {!address.state
              ? "Select state first"
              : districtLoading
              ? "Loading districts..."
              : "Select District"}
          </option>

          {districts.map((dist) => (
            <option key={dist.id} value={dist.id}>
              {dist.district_name}
            </option>
          ))}
        </select>
      </div>

      {/* BLOCK */}
      <div className="relative">
        <span className="absolute left-3 top-3">🏢</span>
        <select
          value={address.block || ""}
          onChange={(e) => {
            const blockId = Number(e.target.value);

            // 1️⃣ Update address for UI
            onChange({ ...address, block: blockId });

            // 2️⃣ 🔥 Trigger drone filtering
            onBlockSelect(blockId);
          }}
          disabled={!address.district}
          className="w-full pl-10 pr-3 py-3 border rounded-xl"
        >
          <option value="">
            {!address.district
              ? "Select district first"
              : blockLoading
              ? "Loading blocks..."
              : "Select Block"}
          </option>

          {blocks.map((blk) => (
            <option key={blk.id} value={blk.id}>
              {blk.block_name}
            </option>
          ))}
        </select>
      </div>

      {/* CONTINUE (optional, you already auto-advance) */}
      {address.state && address.district && address.block && onContinue && (
        <button
          onClick={onContinue}
          className="w-full bg-blue-600 text-white py-3 rounded-xl"
        >
          Continue
        </button>
      )}
    </div>
  );
}
