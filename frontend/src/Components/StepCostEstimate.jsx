import { useMemo, useEffect } from "react";

export default function StepCostEstimate({ area, crop, onPriceChange }) {

  const costDetails = useMemo(() => {
    if (!crop || !crop.price_per_acre || !area) {
      return {
        ratePerAcre: 0,
        totalCost: 0,
        tax: 0,
        grandTotal: 0,
      };
    }

    const ratePerAcre = Number(crop.price_per_acre);
    const totalArea = Number(area) || 0;

    const baseCost = totalArea * ratePerAcre;
    const tax = Math.round(baseCost * 0.05); // 5% GST
    const grandTotal = baseCost + tax;

    return {
      ratePerAcre,
      totalCost: baseCost,
      tax,
      grandTotal,
    };
  }, [area, crop]);

  // 🔥 send price back to BookDrone
  useEffect(() => {
    if (!onPriceChange) return;

    onPriceChange({
      price: costDetails.totalCost,
      tax: costDetails.tax,
      total_price: costDetails.grandTotal,
    });
  }, [costDetails, onPriceChange]);

  if (!area || !crop) return null;

  return (
    <div className="bg-white border rounded-xl p-4 shadow-sm space-y-3">
      <h3 className="text-sm font-semibold text-gray-800">
        Estimated Cost
      </h3>

      <div className="flex justify-between text-sm text-gray-600">
        <span>Crop</span>
        {/* ✅ FIX — render only name, not object */}
        <span className="font-medium">
          {crop.name}
        </span>
      </div>

      <div className="flex justify-between text-sm text-gray-600">
        <span>Area</span>
        <span className="font-medium">
          {area} acres
        </span>
      </div>

      <div className="flex justify-between text-sm text-gray-600">
        <span>Rate / Acre</span>
        <span className="font-medium">
          ₹{costDetails.ratePerAcre}
        </span>
      </div>

      <hr />

      <div className="flex justify-between text-sm text-gray-600">
        <span>Base Cost</span>
        <span className="font-medium">
          ₹{costDetails.totalCost}
        </span>
      </div>

      <div className="flex justify-between text-sm text-gray-600">
        <span>GST (5%)</span>
        <span className="font-medium">
          ₹{costDetails.tax}
        </span>
      </div>

      <div className="flex justify-between text-sm font-semibold text-gray-800">
        <span>Total Estimated Cost</span>
        <span className="text-green-600">
          ₹{costDetails.grandTotal}
        </span>
      </div>

      <p className="text-[11px] text-gray-400">
        * This is an estimated cost. Final price may vary.
      </p>
    </div>
  );
}
