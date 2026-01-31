import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  CreditCard,
  XCircle,
  MessageSquare,
  CheckCircle,
  Filter,
} from "lucide-react";
import BottomNav from "../Components/BottomNav";

export default function MyOrdersMobile() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showFilter, setShowFilter] = useState(false);
  const [filterType, setFilterType] = useState("recent");

  const containerRef = useRef(null);
  const userId = localStorage.getItem("userId");

  /* ---------------- FETCH ORDERS ---------------- */
  useEffect(() => {
    if (!userId) return;

    setLoading(true);

    const payload = {
      user_id: userId,
      page: 1,
      pageSize: 20,
      orderBy: "created_on",
      orderType: "DESC",
    };

    if (filterType === "paid") payload.is_paid = true;
    if (filterType === "pending") payload.is_paid = false;

    axios
      .post("https://darhubbackend.onrender.com/order/filter-orders", payload)
      .then((res) => {
        const data = res.data?.orders || [];
        setOrders(data);

        setTimeout(() => {
          if (containerRef.current && data.length > 0) {
            const cardWidth =
              containerRef.current.firstChild?.offsetWidth || 0;
            containerRef.current.scrollLeft =
              cardWidth * (data.length - 1);
            setActiveIndex(data.length - 1);
          }
        }, 100);
      })
      .catch((err) => {
        console.error("Error fetching orders", err);
      })
      .finally(() => setLoading(false));
  }, [userId, filterType]);

  /* ---------------- HELPERS ---------------- */
  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const statusBadge = (order) => {
    if (order.is_paid)
      return (
        <Badge color="green" icon={<CheckCircle size={14} />}>
          Paid
        </Badge>
      );

    if (order.order_status?.toLowerCase().includes("waiting"))
      return (
        <Badge color="yellow" icon={<Clock size={14} />}>
          Waiting
        </Badge>
      );

    return (
      <Badge color="blue" icon={<Clock size={14} />}>
        Pending
      </Badge>
    );
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="min-h-screen bg-gray-100 pb-24 relative">
      {/* HEADER */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-5">
        <h1 className="text-lg font-semibold">My Orders</h1>
        <p className="text-xs opacity-90">
          Swipe horizontally to browse your bookings
        </p>
      </div>

      {/* CONTENT */}
      {loading ? (
        <p className="text-center mt-10 text-sm text-gray-500">
          Loading orders...
        </p>
      ) : orders.length === 0 ? (
        <p className="text-center mt-10 text-sm text-gray-500">
          No orders found
        </p>
      ) : (
        <div className="mt-6">
          <div
            ref={containerRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth px-[10%] pb-6"
            onScroll={(e) => {
              const scrollLeft = e.target.scrollLeft;
              const cardWidth =
                e.target.firstChild?.offsetWidth || 1;
              setActiveIndex(Math.round(scrollLeft / cardWidth));
            }}
          >
            {orders.map((order, index) => (
              <motion.div
                key={order.booking_id}
                className="min-w-[80%] snap-center bg-white rounded-2xl shadow-xl"
                animate={{
                  scale: index === activeIndex ? 1 : 0.9,
                  opacity: index === activeIndex ? 1 : 0.6,
                }}
                transition={{ duration: 0.35 }}
              >
                <img
                  src="https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg"
                  alt="Drone"
                  className="w-full h-40 object-cover rounded-t-2xl"
                />

                <div className="p-4 space-y-3">
                  {statusBadge(order)}

                  <div className="text-sm space-y-1">
                    <p>
                      <b>Booking ID:</b>{" "}
                      {order.booking_id?.slice(0, 8)}...
                    </p>
                    <p>
                      <b>Land:</b>{" "}
                      {order.land_in_acers ?? "-"} acres
                    </p>
                    <p>
                      <b>Schedule:</b>{" "}
                      {formatDate(order.start_date)} →{" "}
                      {formatDate(order.end_date)}
                    </p>
                  </div>

                  <div className="flex justify-between border-t pt-3">
                    <span className="text-sm text-gray-600">
                      Total Amount
                    </span>
                    <span className="text-lg font-semibold text-green-600">
                      ₹{order.total_price ?? order.price}
                    </span>
                  </div>

                  <div className="grid gap-2 pt-2">
                    {!order.is_paid && (
                      <ActionButton
                        color="green"
                        icon={<CreditCard size={18} />}
                        label="Pay Now"
                      />
                    )}

                    <ActionButton
                      color="blue"
                      icon={<MessageSquare size={18} />}
                      label="Review / Complaint"
                    />

                    {!order.is_paid && (
                      <ActionButton
                        color="red"
                        outline
                        icon={<XCircle size={18} />}
                        label="Cancel Booking"
                      />
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* FILTER BUTTON */}
      <button
        onClick={() => setShowFilter(true)}
        className="fixed bottom-24 right-5 bg-blue-600 text-white p-4 rounded-full shadow-lg"
      >
        <Filter size={20} />
      </button>

      {/* FILTER SHEET */}
      <AnimatePresence>
        {showFilter && (
          <motion.div
            initial={{ y: 300 }}
            animate={{ y: 0 }}
            exit={{ y: 300 }}
            className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl p-5 shadow-xl"
          >
            <h3 className="font-semibold mb-4">Filter Orders</h3>

            <FilterBtn
              label="Recent Orders"
              onClick={() => {
                setFilterType("recent");
                setShowFilter(false);
              }}
            />

            <FilterBtn
              label="Paid Orders"
              onClick={() => {
                setFilterType("paid");
                setShowFilter(false);
              }}
            />

            <FilterBtn
              label="Pending Orders"
              onClick={() => {
                setFilterType("pending");
                setShowFilter(false);
              }}
            />

            <button
              className="w-full mt-4 py-3 rounded-xl bg-gray-200"
              onClick={() => {
                setFilterType("recent");
                setShowFilter(false);
              }}
            >
              Clear Filter
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}

/* ---------------- SMALL COMPONENTS ---------------- */

function FilterBtn({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full py-3 mb-2 rounded-xl bg-blue-50 text-blue-600 font-medium"
    >
      {label}
    </button>
  );
}

function Badge({ color, icon, children }) {
  const colors = {
    green: "bg-green-100 text-green-700",
    yellow: "bg-yellow-100 text-yellow-800",
    blue: "bg-blue-100 text-blue-700",
  };

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${colors[color]}`}
    >
      {icon}
      {children}
    </div>
  );
}

function ActionButton({ color, icon, label, outline }) {
  const base =
    "w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition";

  const colorMap = {
    green: {
      solid: "bg-green-600 hover:bg-green-700 text-white",
      outline: "border border-green-500 text-green-600 hover:bg-green-50",
    },
    blue: {
      solid: "bg-blue-600 hover:bg-blue-700 text-white",
      outline: "border border-blue-500 text-blue-600 hover:bg-blue-50",
    },
    red: {
      solid: "bg-red-600 hover:bg-red-700 text-white",
      outline: "border border-red-500 text-red-600 hover:bg-red-50",
    },
  };

  const styles = outline
    ? colorMap[color].outline
    : colorMap[color].solid;

  return (
    <button className={`${base} ${styles}`}>
      {icon}
      {label}
    </button>
  );
}
