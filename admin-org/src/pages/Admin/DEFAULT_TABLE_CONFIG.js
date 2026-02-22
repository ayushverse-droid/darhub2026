export const DEFAULT_TABLE_CONFIG = {
  rowsPerPage: 10,
  enableSearch: true,
  enableSort: true,
  enableFilter: true,
  columns: [
    { key: "status", label: "Status", visible: true },
    { key: "codeLookup", label: "Surcharge Code Lookup Value", visible: true },
    { key: "codeReplace", label: "Surcharge Code Replace Value", visible: true },
    { key: "descLookup", label: "Surcharge Description Lookup Value", visible: true },
    { key: "descReplace", label: "Surcharge Description Replace Value", visible: true },
    { key: "createdBy", label: "Created By", visible: true }
  ]
};
