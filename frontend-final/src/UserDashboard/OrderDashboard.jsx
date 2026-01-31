import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {
  CheckCircle,
  Clock,
  XCircle,
  CreditCard,
  Truck,
  Filter,
  Search,
  Loader2,
} from "lucide-react";

/* ---------------- SAMPLE TIMELINE (STATIC) ---------------- */
const STATUS_FLOW = [
  { key: "ORDER PLACED", title: "Order Placed", desc: "Service request placed." },
  { key: "ASSIGNED", title: "Assigned", desc: "Operator assigned." },
  { key: "JOB STARTED", title: "Job Started", desc: "Work has started." },
  { key: "WORK IN PROGRESS", title: "Work in Progress", desc: "Work ongoing." },
  { key: "WORK COMPLETED", title: "Work Completed", desc: "Work finished." },
  { key: "PAYMENT SUCCESS", title: "Payment Success", desc: "Payment received." },
  { key: "ORDER COMPLETED", title: "Order Completed", desc: "Order closed." },
];

export default function OrderDashboard() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true); // ✅ LOADER STATE

  const [counts, setCounts] = useState({
    total: 0,
    inProgress: 0,
    completed: 0,
    paymentDue: 0,
  });

  const userId = localStorage.getItem("userId");

  /* ---------------- FETCH ORDERS ---------------- */
  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await axios.post(
        "https://darhubbackend.onrender.com/order/filter-orders",
        {
          user_id: userId,
          page: 1,
          pageSize: 50,
        }
      );

      const data = res.data.orders || [];
      setOrders(data);

      /* -------- SUMMARY COUNTS -------- */
      const total = data.length;
      const completed = data.filter((o) =>
        o.order_status?.includes("COMPLETED")
      ).length;
      const inProgress = data.filter((o) =>
        o.order_status?.includes("WORK")
      ).length;
      const paymentDue = data.filter((o) => o.is_paid === false).length;

      setCounts({ total, inProgress, completed, paymentDue });
    } catch (err) {
      console.error("Failed to fetch orders", err);
    } finally {
      setLoading(false); // ✅ STOP LOADER
    }
  };

  useEffect(() => {
    if (userId) fetchOrders();
  }, [userId]);

  /* ---------------- FRONTEND FILTER ---------------- */
  const filteredOrders = orders.filter((o) => {
    if (
      search &&
      !o.booking_id?.toLowerCase().includes(search.toLowerCase())
    )
      return false;

    if (filter !== "ALL" && !o.order_status?.includes(filter)) return false;

    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 relative">
      <h1 className="text-xl md:text-2xl font-bold mb-4">My Orders</h1>

      {/* ---------------- LOADER OVERLAY ---------------- */}
      {loading && (
        <div className="absolute inset-0 bg-white/70 flex flex-col items-center justify-center z-50">
          <Loader2 className="animate-spin text-blue-600" size={40} />
          <p className="mt-3 text-sm text-gray-600">
            Fetching your orders...
          </p>
        </div>
      )}

      {/* ---------------- SUMMARY ---------------- */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <SummaryCard title="Total" value={counts.total} icon={<Truck />} />
        <SummaryCard title="In Progress" value={counts.inProgress} icon={<Clock />} />
        <SummaryCard title="Completed" value={counts.completed} icon={<CheckCircle />} />
        <SummaryCard title="Payment Due" value={counts.paymentDue} icon={<CreditCard />} />
      </div>

      {/* ---------------- FILTERS ---------------- */}
      <div className="flex flex-col md:flex-row gap-3 mb-4">
        <div className="flex items-center gap-2 bg-white p-2 rounded-lg shadow w-full md:w-64">
          <Search size={16} />
          <input
            placeholder="Search Order ID"
            className="outline-none w-full text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2 bg-white p-2 rounded-lg shadow w-full md:w-48">
          <Filter size={16} />
          <select
            className="outline-none text-sm w-full"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="ALL">All</option>
            <option value="WORK">Work</option>
            <option value="PAYMENT">Payment</option>
            <option value="ORDER">Order</option>
          </select>
        </div>
      </div>

      {/* ---------------- DESKTOP TABLE ---------------- */}
      <div className="hidden md:block bg-white rounded-xl shadow">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="p-3">Order</th>
              <th>Drone</th>
              <th>Crop</th>
              <th>Status</th>
              <th>Payment</th>
              <th>Amount</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order.booking_id} className="border-b hover:bg-gray-50">
                <td className="p-3 font-medium">{order.booking_id}</td>
                <td>{order.assignee?.[0]?.drone_name || "—"}</td>
                <td>{order.crop_name || "—"}</td>
                <td><StatusBadge status={order.order_status} /></td>
                <td>{order.is_paid ? "PAID" : "PENDING"}</td>
                <td>₹{order.total_amount || 0}</td>
                <td>
                  <button
                    onClick={() => setSelectedOrder(order)}
                    className="text-blue-600"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ---------------- MOBILE ---------------- */}
      <div className="md:hidden space-y-3">
        {filteredOrders.map((order) => (
          <div key={order.booking_id} className="bg-white p-4 rounded-xl shadow">
            <div className="flex justify-between">
              <p className="font-semibold">{order.booking_id}</p>
              <StatusBadge status={order.order_status} />
            </div>
            <p className="text-sm text-gray-600">
              {order.assignee?.[0]?.drone_name || "Drone"} • {order.crop_name || "Crop"}
            </p>
            <p className="text-sm">
              ₹{order.total_amount || 0} • {order.is_paid ? "PAID" : "PENDING"}
            </p>
            <button
              onClick={() => setSelectedOrder(order)}
              className="mt-2 text-blue-600 text-sm cursor-pointer"
            >
              View Timeline
            </button>
          </div>
        ))}
      </div>

      {/* ---------------- TIMELINE (SAMPLE ONLY) ---------------- */}
      {selectedOrder && (
        <motion.div
          initial={{ y: 300 }}
          animate={{ y: 0 }}
          className="fixed inset-x-0 bottom-0 md:top-0 md:right-0 md:left-auto md:w-96 h-[85vh] md:h-full bg-white shadow-2xl p-5 overflow-y-auto"
        >
          <div className="flex justify-between mb-4">
            <h3 className="font-bold text-lg">Order Timeline</h3>
            <button className="cursor-pointer" onClick={() => setSelectedOrder(null)}>
              <XCircle />
            </button>
          </div>

          {STATUS_FLOW.map((s, i) => (
            <TimelineStep
              key={s.key}
              title={s.title}
              desc={s.desc}
              active={s.key === selectedOrder.order_status}
              completed={
                i <
                STATUS_FLOW.findIndex(
                  (x) => x.key === selectedOrder.order_status
                )
              }
              isLast={i === STATUS_FLOW.length - 1}
            />
          ))}
        </motion.div>
      )}
    </div>
  );
}

/* ---------------- COMPONENTS ---------------- */

function SummaryCard({ title, value, icon }) {
  return (
    <div className="bg-white p-3 rounded-xl shadow flex gap-3 items-center">
      <div className="p-2 bg-blue-100 text-blue-600 rounded-full">
        {icon}
      </div>
      <div>
        <p className="text-xs text-gray-500">{title}</p>
        <p className="text-lg font-bold">{value}</p>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  let color = "bg-gray-200 text-gray-700";
  if (status?.includes("WORK")) color = "bg-yellow-100 text-yellow-700";
  if (status?.includes("COMPLETED"))
    color = "bg-green-100 text-green-700";

  return (
    <span className={`px-2 py-1 rounded-full text-xs ${color}`}>
      {status}
    </span>
  );
}

function TimelineStep({ title, desc, active, completed, isLast }) {
  return (
    <div className="flex gap-4 relative pb-6">
      {!isLast && (
        <span className="absolute left-[7px] top-6 h-full w-[2px] bg-gray-300" />
      )}
      <div className="z-10">
        <div
          className={`w-4 h-4 rounded-full ${
            completed
              ? "bg-green-500"
              : active
              ? "bg-blue-500 animate-pulse"
              : "bg-gray-300"
          }`}
        />
      </div>
      <div>
        <p className={`text-sm font-medium ${active ? "text-blue-600" : ""}`}>
          {title}
        </p>
        <p className="text-xs text-gray-500">{desc}</p>
      </div>
    </div>
  );
}
