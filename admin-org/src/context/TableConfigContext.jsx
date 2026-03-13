import React, { createContext, useContext, useState } from "react";
import { DEFAULT_TABLE_CONFIG } from "../pages/Admin/DEFAULT_TABLE_CONFIG.js";

const TableConfigContext = createContext();

export const TableConfigProvider = ({ children }) => {
  const [config, setConfig] = useState(DEFAULT_TABLE_CONFIG);

  return (
    <TableConfigContext.Provider value={{ config, setConfig }}>
      {children}
    </TableConfigContext.Provider>
  );
};

export const useTableConfig = () => useContext(TableConfigContext);
