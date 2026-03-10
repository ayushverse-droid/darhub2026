import { dashboardStats } from "../constants/dashboardData";

const Dashboard = () => {
  return (
    <div className="p-[30px]">

      {/* Header */}
      <div className="mb-[25px]">
        <h2 className="m-0">Rajendra</h2>
        <p className="text-gray-500">
          Hi, Rajendra Welcome back!
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-[20px] [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">

        {/* Revenue */}
        <div className="bg-white p-[20px] rounded-[12px] shadow-[0_4px_15px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-[5px] md:col-span-2">
          <h4 className="m-0 text-gray-500 font-medium">Revenue</h4>
          <h2 className="my-[10px]">₹ 00</h2>
          <span className="text-sm text-gray-500">Till 29 December 2025</span>
        </div>

        {["Requests","Pilots","Drones","Customers","Total Services","Locations","My Team"].map((title, index) => (
          <div key={index} className="bg-white p-[20px] rounded-[12px] shadow-[0_4px_15px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-[5px]">
            <h4 className="m-0 text-gray-500 font-medium">{title}</h4>
            <h2 className="my-[10px]">00</h2>
          </div>
        ))}

      </div>

      {/* Bottom Grid */}
      <div className="mt-[30px] grid gap-[20px] grid-cols-2 md:grid-cols-2 max-[768px]:grid-cols-1">
        <div className="bg-white p-[25px] rounded-[12px] min-h-[200px] shadow-[0_4px_15px_rgba(0,0,0,0.05)]">
          <h3 className="mb-2 font-semibold">Total Request Status</h3>
          <p>You haven't received any request yet!</p>
        </div>

        <div className="bg-white p-[25px] rounded-[12px] min-h-[200px] shadow-[0_4px_15px_rgba(0,0,0,0.05)]">
          <h3 className="mb-2 font-semibold">Orders</h3>
          <p>No orders available.</p>
        </div>
      </div>

      {/* ===== Charts Section ===== */}
      <div className="mt-[30px] grid gap-6 grid-cols-1 md:grid-cols-2">

        {/* Bar Chart */}
        <div className="bg-white p-6 rounded-[12px] shadow-[0_4px_15px_rgba(0,0,0,0.05)] hover:shadow-lg transition">
          <h3 className="mb-4 font-semibold">Bar Chart</h3>
          <div className="flex items-end h-48 gap-3">
            {dashboardStats.barChart.map((val, idx) => (
              <div
                key={idx}
                className="bg-blue-600 rounded-t-lg transition-all duration-300 hover:bg-blue-700 relative"
                style={{ height: `${val}%`, width: `${100 / dashboardStats.barChart.length - 5}%` }}
              >
                <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-sm text-gray-700 font-medium">{val}</span>
              </div>
            ))}
          </div>
        </div>

{/* ===== Pie Chart Section ===== */}
<div className="bg-white p-6 rounded-[12px] shadow-[0_4px_15px_rgba(0,0,0,0.05)] hover:shadow-lg transition flex flex-col items-center justify-center">
  <h3 className="mb-4 font-semibold text-center">Pie Chart</h3>

  <div className="relative flex items-center justify-center w-full">
    <svg className="w-48 h-48 md:w-56 md:h-56" viewBox="0 0 42 42">
      {(() => {
        let cumulative = 0;
        let totalValue = dashboardStats.pieChart.reduce((acc, slice) => acc + slice.value, 0);
        return dashboardStats.pieChart.map((slice, idx) => {
          const radius = 21;
          const circumference = 2 * Math.PI * radius;
          const dash = (slice.value / 100) * circumference;
          const offset = circumference * (1 - cumulative / 100);
          cumulative += slice.value;

          return (
            <circle
              key={idx}
              r={radius}
              cx="21"
              cy="21"
              fill="transparent"
              stroke={slice.color}
              strokeWidth="10"
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={circumference - dash - (circumference * ((cumulative - slice.value) / 100))}
              transform="rotate(-90 21 21)"
              className="transition-all duration-500 hover:scale-105 origin-center"
            />
          );
        });
      })()}
    </svg>

    {/* Center total value */}
    <div className="absolute text-lg md:text-xl font-semibold text-gray-700">
      {dashboardStats.pieChart.reduce((acc, slice) => acc + slice.value, 0)}%
    </div>
  </div>

  {/* Legend */}
  <div className="flex gap-3 mt-4 flex-wrap justify-center">
    {dashboardStats.pieChart.map((d, idx) => (
      <div key={idx} className="flex items-center gap-1 text-sm">
        <span className="w-3 h-3 block rounded-full" style={{ backgroundColor: d.color }}></span>
        {d.label}
      </div>
    ))}
  </div>
</div>
      </div>
    </div>
  );
};

export default Dashboard;