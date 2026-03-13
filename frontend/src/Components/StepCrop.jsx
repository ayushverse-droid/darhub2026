import { useEffect, useState } from "react";
import axios from "axios";

export default function StepCrop({ value, onSelect }) {
  const [crops, setCrops] = useState([]);

  useEffect(() => {
    axios
      .get("https://darhubbackend.onrender.com/order/crops/list")
      .then((res) => setCrops(res.data?.data || []))
      .catch((e) => console.error("CROP FETCH ERROR:", e));
  }, []);

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-700">
        Select Crop
      </label>

      <select
        value={value?.id || ""}
        onChange={(e) => {
          const selected = crops.find(
            (c) => String(c.id) === e.target.value
          );
          onSelect(selected);   // 🔥 send FULL OBJECT
        }}
        className="w-full px-4 py-3 rounded-xl border"
      >
        <option value="">Choose crop</option>

        {crops.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
    </div>
  );
}
