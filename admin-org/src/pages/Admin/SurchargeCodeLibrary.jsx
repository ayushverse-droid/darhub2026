import React from "react";
import { useTableConfig } from "../../context/TableConfigContext";
import DynamicTable from "./dynamicTable";

const DATA = [
  {
    status: "Active",
    codeLookup: "...",
    codeReplace: "FRT",
    descLookup: "FREIGHT",
    descReplace: "OCEAN FREIGHT",
    createdBy: "Rik Heijer"
  },
  {
    status: "Inactive",
    codeLookup: "LEFT",
    codeReplace: "LEFO",
    descLookup: "...",
    descReplace: "LEGALISATION FEE ORIGIN",
    createdBy: "Rajendra Bera"
  }
];

const SurchargeCodeLibrary = () => {
  const { config } = useTableConfig();

  return (
    <div className="p-6">
      <DynamicTable data={DATA} config={config} />
    </div>
  );
};

export default SurchargeCodeLibrary;
