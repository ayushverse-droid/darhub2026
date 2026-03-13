import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const initialAddress = {
  lane_1: "",
  lane_2: "",
  state: "", // will store state_id
  district: "", // will store district_id
  block: "", // will store block_id
  village: "",
  pincode: "",
};

const initialSignupData = {
  email: "",
  password: "",
  username: "",
  mobile_number: "",
  first_name: "",
  last_name: "",
  whatsapp_number: "",
  user_image_original_filename: null, // File object
  addresses: [{ ...initialAddress }],
  aadhar_number: "",
  pan_card_number: "",
  role_privilage_id: "",
  confirm_password: "",
};

export default function AuthPage() {

  const navigate = useNavigate(); 

  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [signupStep, setSignupStep] = useState(1);
  const [signupData, setSignupData] = useState(initialSignupData);
  const [signupErrors, setSignupErrors] = useState({});
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginErrors, setLoginErrors] = useState({});

  // ---------- NEW: location dropdown data ----------
  const [states, setStates] = useState([]);
  const [districtsByAddress, setDistrictsByAddress] = useState({}); // { [addressIndex]: [districts] }
  const [blocksByAddress, setBlocksByAddress] = useState({});
  const [loadingSignup, setLoadingSignup] = useState(false);
  const [loadingLogin, setLoadingLogin] = useState(false);
  const [districtLoading, setDistrictLoading] = useState(false);
  const [blockLoading, setBlockLoading] = useState(false);
  // { [addressIndex]: [blocks] }

  // Fetch all states on mount
  useEffect(() => {
    const fetchStates = async () => {
      try {
        const res = await axios.get(
          "https://darhubbackend.onrender.com/api/locations/states"
        );
        setStates(res.data || []);
      } catch (err) {
        console.error("Error fetching states:", err);
      }
    };
    fetchStates();
  }, []);

  // ---------- Helpers ----------
  const handleSignupChange = (field, value) => {
    setSignupData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddressChange = (index, field, value) => {
    setSignupData((prev) => {
      const newAddresses = [...prev.addresses];
      newAddresses[index] = { ...newAddresses[index], [field]: value };
      return { ...prev, addresses: newAddresses };
    });
  };

  const addAddress = () => {
    setSignupData((prev) => ({
      ...prev,
      addresses: [...prev.addresses, { ...initialAddress }],
    }));
  };

  const removeAddress = (index) => {
    setSignupData((prev) => {
      const newAddresses = prev.addresses.filter((_, i) => i !== index);
      return {
        ...prev,
        addresses: newAddresses.length ? newAddresses : [{ ...initialAddress }],
      };
    });

    setDistrictsByAddress((prev) => {
      const copy = { ...prev };
      delete copy[index];
      return copy;
    });

    setBlocksByAddress((prev) => {
      const copy = { ...prev };
      delete copy[index];
      return copy;
    });
  };

  // ---------- NEW: handlers for state/district with API calls ----------
  const handleStateSelect = async (addrIndex, stateId) => {
    // update state id and reset district + block
    setDistrictLoading(true);
    handleAddressChange(addrIndex, "state", stateId);
    handleAddressChange(addrIndex, "district", "");
    handleAddressChange(addrIndex, "block", "");

    // clear previous district/block options
    setDistrictsByAddress((prev) => ({ ...prev, [addrIndex]: [] }));
    setBlocksByAddress((prev) => ({ ...prev, [addrIndex]: [] }));

    if (!stateId) return;

    try {
      const res = await axios.get(
        `https://darhubbackend.onrender.com/api/locations/districts/${stateId}`
      );
      setDistrictsByAddress((prev) => ({
        ...prev,
        [addrIndex]: res.data || [],
      }));
    } catch (err) {
      console.error("Error fetching districts:", err);
    }
    setDistrictLoading(false);
  };

  const handleDistrictSelect = async (addrIndex, districtId) => {
    setBlockLoading(true);

    // update district id and reset block
    handleAddressChange(addrIndex, "district", districtId);
    handleAddressChange(addrIndex, "block", "");

    // clear previous block options
    setBlocksByAddress((prev) => ({ ...prev, [addrIndex]: [] }));

    if (!districtId) return;

    try {
      const res = await axios.get(
        `https://darhubbackend.onrender.com/api/locations/blocks/${districtId}`
      );
      setBlocksByAddress((prev) => ({
        ...prev,
        [addrIndex]: res.data || [],
      }));
    } catch (err) {
      console.error("Error fetching blocks:", err);
    }
    setBlockLoading(false);
  };

  const validateSignupStep = (step) => {
    const errors = {};
    if (step === 1) {
      if (!signupData.first_name) errors.first_name = "First name is required.";
      if (!signupData.last_name) errors.last_name = "Last name is required.";
      if (!signupData.email) errors.email = "Email is required.";
      if (signupData.email && !/\S+@\S+\.\S+/.test(signupData.email)) {
        errors.email = "Enter a valid email.";
      }
      if (!signupData.mobile_number)
        errors.mobile_number = "Mobile number is required.";
      if (!signupData.username) errors.username = "Username is required.";
    }
    if (step === 2) {
      signupData.addresses.forEach((addr, index) => {
        if (!addr.lane_1) {
          errors[`addresses.${index}.lane_1`] = "Lane 1 is required.";
        }
        if (!addr.state) {
          errors[`addresses.${index}.state`] = "State is required.";
        }
        if (!addr.district) {
          errors[`addresses.${index}.district`] = "District is required.";
        }
        if (!addr.village) {
          errors[`addresses.${index}.village`] = "Village is required.";
        }
        if (!addr.pincode) {
          errors[`addresses.${index}.pincode`] = "Pincode is required.";
        }
      });
    }
    if (step === 3) {
      if (!signupData.aadhar_number)
        errors.aadhar_number = "Aadhar number is required.";
      if (!signupData.pan_card_number)
        errors.pan_card_number = "PAN card number is required.";
      if (!signupData.user_image_original_filename) {
        errors.user_image_original_filename = "Profile image is required.";
      }
    }
    if (step === 4) {
      if (!signupData.password) errors.password = "Password is required.";
      if (signupData.password && signupData.password.length < 6) {
        errors.password = "Password must be at least 6 characters.";
      }
      if (!signupData.role_privilage_id) {
        errors.role_privilage_id = "Select a role.";
      }
      if (!signupData.confirm_password)
        errors.confirm_password = "Confirm password is required.";
      if (signupData.password !== signupData.confirm_password) {
        errors.confirm_password = "Passwords do not match.";
      }
    }
    setSignupErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNextStep = () => {
    if (validateSignupStep(signupStep)) {
      setSignupStep((prev) => Math.min(prev + 1, 4));
    }
  };

  const handlePreviousStep = () => {
    setSignupStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
setLoadingSignup(true);

    // Validate all 4 steps
    if (
      !validateSignupStep(1) ||
      !validateSignupStep(2) ||
      !validateSignupStep(3) ||
      !validateSignupStep(4)
    ) {
      return;
    }

    const formData = new FormData();

    // Basic fields
    formData.append("email", signupData.email);
    formData.append("password", signupData.password);
    formData.append("username", signupData.username);
    formData.append("mobile_number", signupData.mobile_number);
    formData.append("first_name", signupData.first_name);
    formData.append("last_name", signupData.last_name);
    formData.append("whatsapp_number", signupData.whatsapp_number);
    formData.append("aadhar_number", signupData.aadhar_number);
    formData.append("pan_card_number", signupData.pan_card_number);
    formData.append("role_privilage_id", signupData.role_privilage_id);

    // Addresses as JSON (now contains state/district/block IDs)
    formData.append("addresses", JSON.stringify(signupData.addresses));

    // Image upload
    if (signupData.user_image_original_filename) {
      formData.append(
        "user_image_original_filename",
        signupData.user_image_original_filename
      );
    }

    try {
      const response = await axios.post(
        "https://darhubbackend.onrender.com/api/register",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("SIGNUP SUCCESS:", response.data);
     Swal.fire("Success", "Account created successfully!", "success").then(() => {
  navigate("/book-drone");
});

    } catch (err) {
      console.error("SIGNUP ERROR:", err.response?.data);
      Swal.fire(
        "Error",
        err.response?.data?.message || "Signup failed",
        "error"
      );
    } finally {
      setLoadingSignup(false);
    }
    setLoadingSignup(false);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
setLoadingLogin(true);

    const errors = {};
    if (!loginEmail) errors.email = "Email is required.";
    if (loginEmail && !/\S+@\S+\.\S+/.test(loginEmail)) {
      errors.email = "Enter a valid email.";
    }
    if (!loginPassword) errors.password = "Password is required.";

    setLoginErrors(errors);
    if (Object.keys(errors).length > 0) return;

    try {
      const response = await axios.post(
        "https://darhubbackend.onrender.com/api/login",
        {
          email: loginEmail,
          password: loginPassword,
        },
        { withCredentials: true }
      );
            const { user, token } = response.data;

    // ✅ STORE FOR LATER USE
    localStorage.setItem("userId", user.id);
    localStorage.setItem("userRole", user.role_privilage_id);
    localStorage.setItem("authToken", token);

      console.log("LOGIN SUCCESS:", response.data);
Swal.fire("Success", "Login successful!", "success").then(() => {
  navigate("/book-drone");
});

    } catch (err) {
      console.log("🔥 FULL LOGIN ERROR:", err);

      if (err.response) {
        console.log("📩 SERVER RESPONSE ERROR:", err.response.data);
        Swal.fire(err.response.data.message || "Login failed");
      } else if (err.request) {
        console.log("❌ NO RESPONSE RECEIVED FROM SERVER:", err.request);
        Swal.fire("Server not responding. Check backend.");
      } else {
        console.log("⚠️ AXIOS ERROR:", err.message);
        Swal.fire("Something went wrong: " + err.message);
      }
    }
    setLoadingLogin(false);
  };

  // ---------- UI ----------
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-emerald-100 to-amber-50 flex items-center justify-center px-4 py-6">
      <div className="max-w-6xl w-full bg-white/80 backdrop-blur-md shadow-xl rounded-3xl overflow-hidden flex flex-col lg:flex-row animate-fade-in-up">
        {/* Left Illustration */}
        <div className="lg:w-1/2 bg-gradient-to-br from-emerald-600 via-emerald-500 to-lime-500 text-white p-8 lg:p-10 flex flex-col justify-between relative">
          <div className="absolute -top-10 -right-16 opacity-30 pointer-events-none">
            <svg width="260" height="260" viewBox="0 0 200 200">
              <circle
                cx="100"
                cy="100"
                r="70"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeDasharray="8 6"
              />
              <circle cx="60" cy="60" r="15" fill="white" opacity="0.4" />
              <circle cx="140" cy="60" r="15" fill="white" opacity="0.4" />
              <circle cx="60" cy="140" r="15" fill="white" opacity="0.4" />
              <circle cx="140" cy="140" r="15" fill="white" opacity="0.4" />
              <rect
                x="80"
                y="80"
                width="40"
                height="40"
                rx="12"
                fill="white"
                opacity="0.8"
              />
            </svg>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 bg-white/15 px-3 py-1 rounded-full mb-6 text-sm">
              <span className="w-2 h-2 rounded-full bg-lime-300" />
              <span>Drone Renting for Farmers</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-semibold mb-4 leading-snug">
              Empowering Farmers with{" "}
              <span className="text-lime-200">Smart Drone Technology</span>
            </h1>
            <p className="text-emerald-50/90 text-sm lg:text-base max-w-md">
              Rent survey drones for crop monitoring, spraying, and field
              analysis. Simple onboarding, verified documents, and
              village-friendly support.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 text-xs lg:text-sm">
            <div className="bg-white/10 rounded-2xl p-4 flex items-start gap-3 shadow-sm">
              <span className="mt-0.5 inline-flex h-8 w-8 rounded-full bg-white/20 items-center justify-center text-lg">
                🛰️
              </span>
              <div>
                <p className="font-medium">Smart Drone Surveys</p>
                <p className="text-emerald-50/80">
                  Monitor crop health and field boundaries with precision.
                </p>
              </div>
            </div>
            <div className="bg-white/10 rounded-2xl p-4 flex items-start gap-3 shadow-sm">
              <span className="mt-0.5 inline-flex h-8 w-8 rounded-full bg-white/20 items-center justify-center text-lg">
                🌾
              </span>
              <div>
                <p className="font-medium">Farmer-first Platform</p>
                <p className="text-emerald-50/80">
                  Built for villages: simple forms, local address support.
                </p>
              </div>
            </div>
            <div className="bg-white/10 rounded-2xl p-4 flex items-start gap-3 shadow-sm">
              <span className="mt-0.5 inline-flex h-8 w-8 rounded-full bg-white/20 items-center justify-center text-lg">
                🛣️
              </span>
              <div>
                <p className="font-medium">Village Roads Ready</p>
                <p className="text-emerald-50/80">
                  Manage multiple farm locations and village addresses.
                </p>
              </div>
            </div>
            <div className="bg-white/10 rounded-2xl p-4 flex items-start gap-3 shadow-sm">
              <span className="mt-0.5 inline-flex h-8 w-8 rounded-full bg-white/20 items-center justify-center text-lg">
                ✅
              </span>
              <div>
                <p className="font-medium">Verified Documents</p>
                <p className="text-emerald-50/80">
                  Aadhar, PAN & KYC ready onboarding with profile image.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Area */}
        <div className="lg:w-1/2 p-6 lg:p-8 flex flex-col justify-center">
          {/* Toggle Login / Signup */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-sm text-emerald-700 font-medium">
                DroneRent Farmer Portal
              </p>
              <h2 className="text-xl lg:text-2xl font-semibold text-slate-800 mt-1">
                {mode === "login"
                  ? "Welcome back 👋"
                  : "Create your farmer account"}
              </h2>
            </div>
            <div className="flex bg-slate-100 rounded-full p-1 text-xs">
              <button
                type="button"
                className={`px-3 py-1 cursor-pointer rounded-full transition ${
                  mode === "login"
                    ? "bg-white shadow-sm text-emerald-700 font-semibold"
                    : "text-slate-500"
                }`}
                onClick={() => setMode("login")}
              >
                Login
              </button>
              <button
                type="button"
                className={`px-3 py-1 cursor-pointer rounded-full transition ${
                  mode === "signup"
                    ? "bg-white shadow-sm text-emerald-700 font-semibold"
                    : "text-slate-500"
                }`}
                onClick={() => {
                  setMode("signup");
                  setSignupStep(1);
                }}
              >
                Signup
              </button>
            </div>
          </div>

          {mode === "login" ? (
            <LoginForm
              email={loginEmail}
              setEmail={setLoginEmail}
              password={loginPassword}
              setPassword={setLoginPassword}
              errors={loginErrors}
              onSubmit={handleLoginSubmit}
              switchToSignup={() => {
                setMode("signup");
                setSignupStep(1);
              }} 
               loadingLogin={loadingLogin} 
            />
          ) : (
            <SignupForm
              step={signupStep}
              setStep={setSignupStep}
              data={signupData}
              errors={signupErrors}
              onChange={handleSignupChange}
              onAddressChange={handleAddressChange}
              onAddAddress={addAddress}
              onRemoveAddress={removeAddress}
              onNext={handleNextStep}
              onPrev={handlePreviousStep}
              onSubmit={handleSignupSubmit}
              states={states}
              districtsByAddress={districtsByAddress}
              blocksByAddress={blocksByAddress}
              onStateSelect={handleStateSelect}
              onDistrictSelect={handleDistrictSelect}
                loadingSignup={loadingSignup}   // ADD THIS
  districtLoading={districtLoading}
  blockLoading={blockLoading}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------- LOGIN FORM ----------------

function LoginForm({
  email,
  setEmail,
  password,
  setPassword,
  errors,
  onSubmit,
  switchToSignup,
  loadingLogin
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="space-y-4">
        {/* Email */}
        <FieldWrapper label="Email" hint="Use the email you registered with.">
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-emerald-600 text-sm">
              📧
            </span>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none text-sm bg-white shadow-sm"
              placeholder="farmer@example.com"
              autoComplete="email"
            />
          </div>
          {errors.email && <ErrorText>{errors.email}</ErrorText>}
        </FieldWrapper>

        {/* Password */}
        <FieldWrapper label="Password" hint="Minimum 6 characters.">
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-emerald-600 text-sm">
              🔒
            </span>
            <input
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none text-sm bg-white shadow-sm"
              placeholder="Enter your password"
              autoComplete="current-password"
            />
          </div>
          {errors.password && <ErrorText>{errors.password}</ErrorText>}
        </FieldWrapper>
      </div>

      <div className="flex items-center justify-between text-xs">
        <button
          type="button"
          className="text-emerald-700 font-medium hover:underline"
        >
          Forgot Password?
        </button>
      </div>

      <button
        type="submit"
        className="w-full py-2.5 cursor-pointer rounded-xl bg-emerald-600 text-white text-sm font-semibold shadow-md hover:bg-emerald-700 transition-transform transform hover:-translate-y-0.5"
        disabled={loadingLogin}
      >
        {loadingLogin ? "Logging in..." : "Login"}
      </button>

      <div className="text-xs text-center text-slate-500">
        Don&apos;t have an account?{" "}
        <button
          type="button"
          onClick={switchToSignup}
          className="text-emerald-700 cursor-pointer font-semibold hover:underline"
        >
          Create an account
        </button>
      </div>
    </form>
  );
}

// ---------------- SIGNUP FORM (MULTI STEP) ----------------

function SignupForm({
  step,
  data,
  errors,
  onChange,
  onAddressChange,
  onAddAddress,
  onRemoveAddress,
  onNext,
  onPrev,
  onSubmit,
  states,
  districtsByAddress,
  blocksByAddress,
  onStateSelect,
  onDistrictSelect,
  loadingSignup,
  blockLoading,
  districtLoading,
}) {
  const stepLabels = [
    "Basic Info",
    "Address Info",
    "Documents",
    "Account Details",
  ];

  return (
    <div onSubmit={onSubmit} className="space-y-5">
      {/* Stepper */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          {stepLabels.map((label, index) => {
            const current = index + 1;
            const active = current === step;
            const done = current < step;
            return (
              <div key={label} className="flex items-center">
                {index > 0 && (
                  <div className="w-5 h-px bg-slate-200 mx-1" aria-hidden />
                )}
                <div className="flex items-center gap-1">
                  <div
                    className={`flex items-center justify-center w-6 h-6 rounded-full border text-[10px] font-semibold ${
                      active
                        ? "bg-emerald-600 border-emerald-600 text-white"
                        : done
                        ? "bg-emerald-100 border-emerald-500 text-emerald-700"
                        : "bg-slate-100 border-slate-300 text-slate-500"
                    }`}
                  >
                    {current}
                  </div>
                  <span
                    className={`hidden sm:inline text-[11px] ${
                      active ? "text-emerald-700" : "text-slate-500"
                    }`}
                  >
                    {label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <span className="text-[11px] text-slate-500">
          Step {step} of {stepLabels.length}
        </span>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm p-4 space-y-4">
        {step === 1 && (
          <StepBasicInfo data={data} errors={errors} onChange={onChange} />
        )}
        {step === 2 && (
          <StepAddressInfo
            addresses={data.addresses}
            errors={errors}
            onAddressChange={onAddressChange}
            onAddAddress={onAddAddress}
            onRemoveAddress={onRemoveAddress}
            states={states}
            districtsByAddress={districtsByAddress}
            blocksByAddress={blocksByAddress}
            onStateSelect={onStateSelect}
            onDistrictSelect={onDistrictSelect}
          />
        )}
        {step === 3 && (
          <StepDocuments data={data} errors={errors} onChange={onChange} />
        )}
        {step === 4 && (
          <StepAccountDetails data={data} errors={errors} onChange={onChange} />
        )}
      </div>

      {/* Navigation buttons */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          disabled={step === 1}
          onClick={onPrev}
          className={`px-4 py-2 cursor-pointer rounded-xl border text-xs font-medium flex items-center gap-1 shadow-sm ${
            step === 1
              ? "border-slate-200 text-slate-300 cursor-not-allowed bg-slate-50"
              : "border-slate-200 text-slate-600 bg-white hover:bg-slate-50"
          }`}
        >
          ⬅ Back
        </button>
        {step < 4 ? (
          <button
            type="button"
            onClick={onNext}
            className="px-5 py-2 cursor-pointer rounded-xl bg-emerald-600 text-white text-xs font-semibold shadow-md hover:bg-emerald-700 transition-transform transform hover:-translate-y-0.5"
          >
            Next Step ➜
          </button>
        ) : (
          <button
            type="submit"
            onClick={onSubmit}
            disabled={loadingSignup}
            className="px-6 py-2 cursor-pointer rounded-xl bg-emerald-600 text-white text-xs font-semibold shadow-md hover:bg-emerald-700 transition-transform transform hover:-translate-y-0.5"
          >
            {loadingSignup ? "Creating..." : "Create Account"}
          </button>
        )}
      </div>

      <p className="text-[11px] text-slate-400 text-center">
        By creating an account, you agree to our terms for drone renting and
        field services.
      </p>
    </div>
  );
}

// --------- STEP COMPONENTS ---------

function StepBasicInfo({ data, errors, onChange }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <FieldWrapper label="First Name" required>
        <InputWithIcon
          icon="👤"
          type="text"
          name="first_name"
          placeholder="Ramesh"
          value={data.first_name}
          onChange={(e) => onChange("first_name", e.target.value)}
        />
        {errors.first_name && <ErrorText>{errors.first_name}</ErrorText>}
      </FieldWrapper>

      <FieldWrapper label="Last Name" required>
        <InputWithIcon
          icon="👨‍🌾"
          type="text"
          name="last_name"
          placeholder="Yadav"
          value={data.last_name}
          onChange={(e) => onChange("last_name", e.target.value)}
        />
        {errors.last_name && <ErrorText>{errors.last_name}</ErrorText>}
      </FieldWrapper>
      <FieldWrapper label="Username" required hint="For login and profile.">
        <InputWithIcon
          icon="🆔"
          type="text"
          name="username"
          placeholder="ramesh_farmer"
          value={data.username}
          onChange={(e) => onChange("username", e.target.value)}
        />
        {errors.username && <ErrorText>{errors.username}</ErrorText>}
      </FieldWrapper>
      <FieldWrapper label="Email" required hint="Used for login and updates.">
        <InputWithIcon
          icon="📧"
          type="email"
          name="email"
          placeholder="farmer@example.com"
          value={data.email}
          onChange={(e) => onChange("email", e.target.value)}
        />
        {errors.email && <ErrorText>{errors.email}</ErrorText>}
      </FieldWrapper>

      <FieldWrapper
        label="Mobile Number"
        required
        hint="Primary contact number."
      >
        <InputWithIcon
          icon="📱"
          type="tel"
          name="mobile_number"
          placeholder="10-digit mobile"
          value={data.mobile_number}
          onChange={(e) => onChange("mobile_number", e.target.value)}
        />
        {errors.mobile_number && <ErrorText>{errors.mobile_number}</ErrorText>}
      </FieldWrapper>

      <FieldWrapper
        label="WhatsApp Number"
        hint="Optional, for booking updates."
      >
        <InputWithIcon
          icon="💬"
          type="tel"
          name="whatsapp_number"
          placeholder="WhatsApp number"
          value={data.whatsapp_number}
          onChange={(e) => onChange("whatsapp_number", e.target.value)}
        />
      </FieldWrapper>
    </div>
  );
}

function StepAddressInfo({
  addresses,
  errors,
  onAddressChange,
  onAddAddress,
  onRemoveAddress,
  states,
  districtsByAddress,
  blocksByAddress,
  onStateSelect,
  onDistrictSelect,
  districtLoading,
  blockLoading,
}) {
  return (
    <div className="space-y-4">
      {addresses.map((addr, index) => {
        const districtOptions = districtsByAddress[index] || [];
        const blockOptions = blocksByAddress[index] || [];

        return (
          <div
            key={index}
            className="border border-emerald-100 rounded-2xl p-3 bg-emerald-50/40 relative"
          >
            <div className="flex items-center justify-between mb-2 text-xs">
              <span className="font-medium text-emerald-800">
                Address {index + 1}
              </span>
              {addresses.length > 1 && (
                <button
                  type="button"
                  onClick={() => onRemoveAddress(index)}
                  className="text-red-500 hover:underline"
                >
                  Remove
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <FieldWrapper label="Lane 1">
                <InputWithIcon
                  icon="🏡"
                  type="text"
                  name={`addresses[${index}].lane_1`}
                  placeholder="House / Street"
                  value={addr.lane_1}
                  onChange={(e) =>
                    onAddressChange(index, "lane_1", e.target.value)
                  }
                />
                {errors[`addresses.${index}.lane_1`] && (
                  <ErrorText>{errors[`addresses.${index}.lane_1`]}</ErrorText>
                )}
              </FieldWrapper>

              <FieldWrapper label="Lane 2">
                <InputWithIcon
                  icon="📍"
                  type="text"
                  name={`addresses[${index}].lane_2`}
                  placeholder="Nearby landmark"
                  value={addr.lane_2}
                  onChange={(e) =>
                    onAddressChange(index, "lane_2", e.target.value)
                  }
                />
              </FieldWrapper>

              {/* State select */}
              <FieldWrapper label="State">
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center text-emerald-600 text-sm">
                    🗺️
                  </span>
                  <select
                    name={`addresses[${index}].state`}
                    value={addr.state || ""}
                    onChange={(e) =>
                      onStateSelect(index, Number(e.target.value))
                    }
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none text-sm bg-white shadow-sm"
                  >
                    <option value="">Select State</option>
                    {states.map((st) => (
                      <option key={st.id} value={st.id}>
                        {st.state_name}
                      </option>
                    ))}
                  </select>
                </div>
                {errors[`addresses.${index}.state`] && (
                  <ErrorText>{errors[`addresses.${index}.state`]}</ErrorText>
                )}
              </FieldWrapper>

              {/* District select */}
              <FieldWrapper label="District">
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center text-emerald-600 text-sm">
                    🏛️
                  </span>
                  <select
                    name={`addresses[${index}].district`}
                    value={addr.district || ""}
                    onChange={(e) =>
                      onDistrictSelect(index, Number(e.target.value))
                    }
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none text-sm bg-white shadow-sm"
                    disabled={!addr.state}
                  >
                    <option value="">
                      {addr.state
                        ? districtLoading
                          ? "Loading..."
                          : "Select District"
                        : "Select state first"}
                    </option>
                    {districtOptions.map((dist) => (
                      <option key={dist.id} value={dist.id}>
                        {dist.district_name}
                      </option>
                    ))}
                  </select>
                </div>
                {errors[`addresses.${index}.district`] && (
                  <ErrorText>{errors[`addresses.${index}.district`]}</ErrorText>
                )}
              </FieldWrapper>

              {/* Block select */}
              <FieldWrapper label="Block">
                <div className="relative">
                  <span className="absolute inset-y-0 left-3 flex items-center text-emerald-600 text-sm">
                    🏢
                  </span>
                  <select
                    name={`addresses[${index}].block`}
                    value={addr.block || ""}
                    onChange={(e) =>
                      onAddressChange(index, "block", Number(e.target.value))
                    }
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none text-sm bg-white shadow-sm"
                    disabled={!addr.district}
                  >
                    <option value="">
                      {addr.district
                        ? blockLoading
                          ? "Loading..."
                          : "Select Block"
                        : "Select district first"}
                    </option>
                    {blockOptions.map((blk) => (
                      <option key={blk.id} value={blk.id}>
                        {blk.block_name}
                      </option>
                    ))}
                  </select>
                </div>
              </FieldWrapper>

              <FieldWrapper label="Village">
                <InputWithIcon
                  icon="🏘️"
                  type="text"
                  name={`addresses[${index}].village`}
                  placeholder="Village"
                  value={addr.village}
                  onChange={(e) =>
                    onAddressChange(index, "village", e.target.value)
                  }
                />
                {errors[`addresses.${index}.village`] && (
                  <ErrorText>{errors[`addresses.${index}.village`]}</ErrorText>
                )}
              </FieldWrapper>

              <FieldWrapper label="Pincode">
                <InputWithIcon
                  icon="📮"
                  type="text"
                  name={`addresses[${index}].pincode`}
                  placeholder="Pincode"
                  value={addr.pincode}
                  onChange={(e) =>
                    onAddressChange(index, "pincode", e.target.value)
                  }
                />
                {errors[`addresses.${index}.pincode`] && (
                  <ErrorText>{errors[`addresses.${index}.pincode`]}</ErrorText>
                )}
              </FieldWrapper>
            </div>
          </div>
        );
      })}

      <button
        type="button"
        onClick={onAddAddress}
        className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
      >
        <span className="inline-flex w-6 h-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-base">
          +
        </span>
        Add More Address
      </button>
      <p className="text-[11px] text-slate-500">
        Add separate addresses for different farms or village fields you manage.
      </p>
    </div>
  );
}

function StepDocuments({ data, errors, onChange }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      
      {/* Aadhar Number */}
      <FieldWrapper label="Aadhar Number">
        <InputWithIcon
          icon="🧾"
          type="text"
          name="aadhar_number"
          placeholder="Aadhar number"
          value={data.aadhar_number}
          onChange={(e) => onChange("aadhar_number", e.target.value)}
        />
        {errors.aadhar_number && (
          <ErrorText>{errors.aadhar_number}</ErrorText>
        )}
      </FieldWrapper>

      {/* PAN Number */}
      <FieldWrapper label="PAN Card Number">
        <InputWithIcon
          icon="💳"
          type="text"
          name="pan_card_number"
          placeholder="PAN number"
          value={data.pan_card_number}
          onChange={(e) => onChange("pan_card_number", e.target.value)}
        />
        {errors.pan_card_number && (
          <ErrorText>{errors.pan_card_number}</ErrorText>
        )}
      </FieldWrapper>

      {/* Profile Image */}
      <div className="sm:col-span-2">
        <FieldWrapper
          label="Profile Image"
          hint="Upload a clear photo for verification."
        >
          <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-emerald-200 rounded-2xl px-4 py-6 bg-emerald-50/40 cursor-pointer hover:border-emerald-400 hover:bg-emerald-50 transition shadow-sm">
            <span className="text-3xl">📷</span>
            <span className="text-xs font-medium text-emerald-800">
              Click to upload your photo
            </span>
            <span className="text-[11px] text-emerald-700">
              JPG, PNG up to 5MB
            </span>

            <input
              type="file"
              name="user_image_original_filename"
              accept="image/*"
              className="hidden"
              onChange={(e) =>
                onChange("user_image_original_filename", e.target.files[0])
              }
            />

            {data.user_image_original_filename && (
              <span className="mt-1 text-[11px] text-emerald-900">
                Selected: {data.user_image_original_filename.name}
              </span>
            )}
          </label>

          {errors.user_image_original_filename && (
            <ErrorText>{errors.user_image_original_filename}</ErrorText>
          )}
        </FieldWrapper>
      </div>
    </div>
  );
}


function StepAccountDetails({ data, errors, onChange }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <FieldWrapper label="Password" required hint="Minimum 6 characters.">
        <InputWithIcon
          icon="🔒"
          type="password"
          name="password"
          placeholder="Create a strong password"
          value={data.password}
          onChange={(e) => onChange("password", e.target.value)}
        />
        {errors.password && <ErrorText>{errors.password}</ErrorText>}
      </FieldWrapper>
      <FieldWrapper label="Confirm Password" required>
        <InputWithIcon
          icon="🔒"
          type="password"
          name="confirm_password"
          placeholder="Re-enter password"
          value={data.confirm_password}
          onChange={(e) => onChange("confirm_password", e.target.value)}
        />
        {errors.confirm_password && (
          <ErrorText>{errors.confirm_password}</ErrorText>
        )}
      </FieldWrapper>

      <FieldWrapper
        label="Role"
        required
        hint="Choose how you will use the platform."
      >
        <div className="relative">
          <span className="absolute inset-y-0 left-3 flex items-center text-emerald-600 text-sm">
            🧩
          </span>
          <select
            name="role_privilage_id"
            value={data.role_privilage_id}
            onChange={(e) => onChange("role_privilage_id", e.target.value)}
            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none text-sm bg-white shadow-sm"
          >
            <option value="">Select role</option>
            <option value="1">Farmer (Rent Drones)</option>
            <option value="2">Drone Operator</option>
            <option value="3">Admin / Manager</option>
          </select>
        </div>
        {errors.role_privilage_id && (
          <ErrorText>{errors.role_privilage_id}</ErrorText>
        )}
      </FieldWrapper>

      <div className="sm:col-span-2">
        <p className="text-[11px] text-slate-500">
          Your role helps us configure the right permissions for booking drones,
          managing tasks and handling payments.
        </p>
      </div>
    </div>
  );
}

// --------- SMALL REUSABLE UI PIECES ---------

function FieldWrapper({ label, hint, required=false, children }) {
  return (
    <div className="space-y-1">
      <label className="flex items-center gap-1 text-xs font-medium text-slate-700">
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {hint && <p className="text-[11px] text-slate-400">{hint}</p>}
    </div>
  );
}

function InputWithIcon({ icon, ...props }) {
  return (
    <div className="relative">
      <span className="absolute inset-y-0 left-3 flex items-center text-emerald-600 text-sm">
        {icon}
      </span>
      <input
        {...props}
        className={`w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none text-sm bg-white shadow-sm ${
          props.className || ""
        }`}
      />
    </div>
  );
}

function ErrorText({ children }) {
  return <p className="text-[11px] text-red-500 mt-0.5">{children}</p>;
}
