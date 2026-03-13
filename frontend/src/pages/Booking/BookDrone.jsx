import { useState, useEffect } from "react";
import axios from "axios";

import StepAddress from "../../Components/StepAddress.jsx";
import StepArea from "../../Components/StepArea";
import StepDate from "../../Components/StepDate";
import StepCrop from "../../Components/StepCrop";
import StepAddressDetails from "../../Components/StepAddressDetails";
import StepReview from "../../Components/StepReview";
import BottomNav from "../../Components/BottomNav";
import StepCostEstimate from "../../Components/StepCostEstimate.jsx";

export default function BookDrone() {
  const [currentStep, setCurrentStep] = useState(0);

  const [filteredDroneIds, setFilteredDroneIds] = useState([]);
  const [dailyLogs, setDailyLogs] = useState([]);
  const [blockedDates, setBlockedDates] = useState([]);
  const [logsLoading, setLogsLoading] = useState(false);

  const [address, setAddress] = useState({
    state: "",
    district: "",
    block: "",
    village: "",
    address1: "",
    address2: "",
  });

  const [selectedStateId, setSelectedStateId] = useState("");
  const [selectedDistrictId, setSelectedDistrictId] = useState("");

  const [area, setArea] = useState("");
  const [sprayDate, setSprayDate] = useState(null);

  // 🔥 CHANGED: crop now stores FULL OBJECT
  const [crop, setCrop] = useState(null);

  const [priceDetails, setPriceDetails] = useState({
    price: 0,
    tax: 0,
    total_price: 0,
  });

  const [cuponId, setCuponId] = useState(null);
  const [discount, setDiscount] = useState(0);

  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [blocks, setBlocks] = useState([]);

  /* ---------------- AUTO PRICE CALCULATION ---------------- */
  useEffect(() => {
    if (!crop || !area) return;

    const base = Number(area) * Number(crop.price_per_acre || 0);
    const tax = base * 0.05; // 5% tax
    const total = base + tax;

    setPriceDetails({
      price: Math.round(base),
      tax: Math.round(tax),
      total_price: Math.round(total),
    });
  }, [crop, area]);

  /* ---------------- FETCH STATES ---------------- */
  useEffect(() => {
    axios
    // https://darhubbackend.onrender.com/api/login
      .get("https://darhubbackend.onrender.com/api/locations/states")
      .then((res) => setStates(res.data || []))
      .catch((e) => console.error("STATES FETCH ERROR:", e));
  }, []);

  /* ---------------- FILTER DRONES ---------------- */
  const filterDronesByLocation = async ({ state, district, block }) => {
    const res = await axios.post(
      "https://darhubbackend.onrender.com/admin/filter-drone",
      { state, district, block }
    );
    const ids = (res.data?.data || []).map((d) => d.id);
    setFilteredDroneIds(ids);
  };

  /* ---------------- DAILY LOGS ---------------- */
  const fetchDailyLogsAndBlockedDates = async (droneIds) => {
    if (!droneIds.length) return;

    try {
      setLogsLoading(true);

      const res = await axios.post(
        "https://darhubbackend.onrender.com/admin/spraying-daily-logs/filter",
        { drone_ids: droneIds }
      );

      const logs = res.data?.data || [];
      setDailyLogs(logs);

      const total = droneIds.length;
      const map = {};

      logs.forEach((l) => {
        if (!map[l.working_date]) map[l.working_date] = new Set();
        map[l.working_date].add(l.drone_id);
      });

      const blocked = Object.entries(map)
        .filter(([_, s]) => s.size === total)
        .map(([d]) => d);

      setBlockedDates(blocked);
    } finally {
      setLogsLoading(false);
    }
  };

  /* ---------------- HANDLERS ---------------- */
  const handleStateSelect = async (id) => {
    setSelectedStateId(id);
    setAddress((p) => ({ ...p, state: id, district: "", block: "" }));

    const res = await axios.get(
      `https://darhubbackend.onrender.com/api/locations/districts/${id}`
    );
    setDistricts(res.data || []);
  };

  const handleDistrictSelect = async (id) => {
    setSelectedDistrictId(id);
    setAddress((p) => ({ ...p, district: id, block: "" }));

    const res = await axios.get(
      `https://darhubbackend.onrender.com/api/locations/blocks/${id}`
    );
    setBlocks(res.data || []);
  };

  const handleBlockSelect = async (id) => {
    setAddress((p) => ({ ...p, block: id }));

    setLogsLoading(true);
    await filterDronesByLocation({
      state: selectedStateId,
      district: selectedDistrictId,
      block: id,
    });

    setCurrentStep(1);
  };

  useEffect(() => {
    if (filteredDroneIds.length) {
      fetchDailyLogsAndBlockedDates(filteredDroneIds);
    }
  }, [filteredDroneIds]);

  /* ---------------- CREATE ORDER ---------------- */
  const createOrder = async () => {
    try {
      if (!sprayDate) throw new Error("Start date missing");
      if (!area || Number(area) <= 0) throw new Error("Area missing");
      if (!crop?.id) throw new Error("Crop not selected");

      const formatDate = (d) => {
        const dt = new Date(d);
        return `${dt.getFullYear()}-${dt.getMonth() + 1}-${dt.getDate()}`;
      };

      const startDate = formatDate(sprayDate);

      const payload = {
        start_date: startDate,
        end_date:null,
        num_of_days: 1,

        // 🔥 FIXED
        crop_type_id: Number(crop.id),

        land_in_acers: Number(area),

        // 🔥 AUTO CALCULATED
        price: Number(priceDetails.price),
        tax: Number(priceDetails.tax),
        total_price: Number(priceDetails.total_price),

        cupon_id: cuponId ? Number(cuponId) : null,
        discount: Number(discount || 0),

      user_id: localStorage.getItem("userId"),

// 
        address: {
          state: Number(address.state),
          district: Number(address.district),
          block: Number(address.block),
          village: address.village || "",
          address1: address.address1 || "",
          address2: address.address2 || "",
        },
      };

      console.log("✅ FINAL PAYLOAD SENT:", payload);

      const res = await axios.post(
        "https://darhubbackend.onrender.com/order/create-order",
        payload
      );

      if (!res.data || !res.data.booking_id) {
        throw new Error("Order not created");
      }

      return res.data;
    } catch (error) {
      console.error("CREATE ORDER ERROR:", error.message);
      throw error;
    }
  };

  const resetBooking = () => {
    setCurrentStep(0);
    setFilteredDroneIds([]);
    setDailyLogs([]);
    setBlockedDates([]);
    setSelectedStateId("");
    setSelectedDistrictId("");
    setAddress({
      state: "",
      district: "",
      block: "",
      village: "",
      address1: "",
      address2: "",
    });
    setArea("");
    setSprayDate(null);
    setCrop(null);
    setPriceDetails({ price: 0, tax: 0, total_price: 0 });
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="min-h-screen bg-gray-50 pb-28 relative">
      {logsLoading && <ProfessionalDroneLoader />}

      <div className={`${logsLoading ? "blur-sm pointer-events-none" : ""}`}>
        <div className="max-w-md mx-auto px-4 pt-4 relative">
          {/* HEADER */}
          <div className="flex items-center gap-3 mb-3">
            <button className="text-xl">←</button>
            <h1 className="text-lg font-semibold">Spraying</h1>
          </div>

          <div className="text-xs text-gray-500 mb-6">
            Step {currentStep + 1} of 7
          </div>

          <div className="absolute left-7 top-32 bottom-0 w-[2px] bg-gray-200" />

          {currentStep >= 0 && (
            <StepWrapper icon="📍">
              <StepAddress
                address={address}
                onChange={setAddress}
                states={states}
                districts={districts}
                blocks={blocks}
                onStateSelect={handleStateSelect}
                onDistrictSelect={handleDistrictSelect}
                onBlockSelect={handleBlockSelect}
              />
            </StepWrapper>
          )}

          {currentStep >= 1 && !logsLoading && (
            <StepWrapper icon="📅">
              <StepDate
                value={sprayDate}
                blockedDates={blockedDates}
                onSelect={(d) => {
                  setSprayDate(d);
                  setCurrentStep(2);
                }}
              />
            </StepWrapper>
          )}

          {currentStep >= 2 && (
            <StepWrapper icon="🌾">
              <StepArea
                area={area}
                onChange={setArea}
                onContinue={() => setCurrentStep(3)}
              />
            </StepWrapper>
          )}

          {currentStep >= 3 && (
            <StepWrapper icon="🌱">
              <StepCrop
                value={crop}
                onSelect={(selectedCrop) => {
                  setCrop(selectedCrop);   // 🔥 full crop object
                  setCurrentStep(4);
                }}
              />
            </StepWrapper>
          )}

          {currentStep >= 4 && (
            <StepWrapper icon="🏠">
              <StepAddressDetails
                address={address}
                onChange={setAddress}
                onContinue={() => setCurrentStep(5)}
              />
            </StepWrapper>
          )}

          {currentStep >= 5 && (
            <StepWrapper icon="💰">
              <StepCostEstimate
                area={area}
                crop={crop}
                onPriceChange={setPriceDetails}
              />
              <button
                onClick={() => setCurrentStep(6)}
                className="mt-4 w-full bg-blue-600 text-white py-3 rounded-xl"
              >
                Continue
              </button>
            </StepWrapper>
          )}

          {currentStep >= 6 && (
            <StepWrapper icon="✅">
              <StepReview
                data={{
                  filteredDroneIds,
                  address,
                  area,
                  sprayDate,
                  crop,
                  priceDetails,
                }}
                onConfirm={createOrder}
                onReset={resetBooking}
              />
            </StepWrapper>
          )}
        </div>

        <BottomNav />
      </div>
    </div>
  );
}

/* ---------------- LOADER ---------------- */
function ProfessionalDroneLoader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-2xl px-10 py-8 flex flex-col items-center gap-4 border border-white/40">
        <svg
          className="w-16 h-16 text-blue-600 animate-spin-slow"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="9" y="9" width="6" height="6" rx="2" />
          <path d="M9 9L3 3" />
          <path d="M15 9L21 3" />
          <path d="M9 15L3 21" />
          <path d="M15 15L21 21" />
          <circle cx="3" cy="3" r="2" />
          <circle cx="21" cy="3" r="2" />
          <circle cx="3" cy="21" r="2" />
          <circle cx="21" cy="21" r="2" />
        </svg>
        <p className="text-sm font-semibold text-gray-700">
          Checking drone availability…
        </p>
      </div>
    </div>
  );
}

/* ---------------- STEP WRAPPER ---------------- */
function StepWrapper({ icon, children }) {
  return (
    <div className="relative flex gap-4 mb-8">
      <div className="flex flex-col items-center">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm bg-blue-600 text-white">
          {icon}
        </div>
        <div className="w-[2px] flex-1 mt-1 bg-gray-200" />
      </div>
      <div className="flex-1 bg-white rounded-xl p-4 shadow-sm">
        {children}
      </div>
    </div>
  );
}
