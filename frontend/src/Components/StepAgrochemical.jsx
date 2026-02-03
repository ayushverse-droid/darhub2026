export default function StepAgrochemical({ value, onSelect }) {
  return (
    <>
      <label className="text-sm font-medium">
        Select Agrochemical
      </label>

      <select
        value={value}
        onChange={(e) => onSelect(e.target.value)}
        className="w-full mt-2 p-3 border rounded-xl"
      >
        <option value="">Select</option>
        <option value="pesticides">Pesticides</option>
        <option value="fertilizers">Fertilizers</option>
        <option value="herbicides">Herbicides</option>
      </select>
    </>
  );
}
