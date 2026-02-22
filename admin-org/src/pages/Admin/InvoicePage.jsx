import React from "react";
import DynamicTable from "./dynamicTable.jsx"

const InvoicePage = () => {
  // 🔹 TEMP DATA to test UI & functionality
  const droneData = [
    { name: "Drone X", model: "AG-01", owner: "Anish" },
    { name: "Drone Y", model: "AG-02", owner: "Ravi" },
    { name: "Drone Z", model: "AG-03", owner: "Suresh" }
  ];

  const columns = [
    { header: "Name", accessor: "name" },
    { header: "Model", accessor: "model" },
    { header: "Owner", accessor: "owner" }
  ];

  return (
    <div className="p-6">
      <DynamicTable
        title="Drone List"
        data={droneData}
        columns={columns}
        pageSize={2}
      />
    </div>
  );
};

export default InvoicePage;
