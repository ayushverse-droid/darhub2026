export default function StepArea({ area, onChange, onContinue }) {
  const valid = area && !isNaN(area) && Number(area) > 0;

  return (
    <>
      <label className="text-sm font-medium">
        How many acres you want to spray?
      </label>

      <input
        type="text"
        value={area}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter area in acres"
        className="w-full mt-2 p-3 border rounded-xl"
      />

      <button
        disabled={!valid}
        onClick={onContinue}
        className={`mt-4 w-full py-3 rounded-xl ${
          valid ? "bg-blue-600 text-white" : "bg-gray-300"
        }`}
      >
        Continue
      </button>
    </>
  );
}
