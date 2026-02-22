// columnConfig.js
export const columnConfigs = {
  invoice_table: [
    {
      id: 1,
      label: "Invoice No",
      key: "invoice_no",
      visible: true,
      sortable: true,
      filterable: true,
      filterType: "text"
    },
    {
      id: 2,
      label: "Total Amount",
      key: "total_amount",
      visible: true,
      sortable: true,
      filterable: true,
      filterType: "text"
    },
    {
      id: 3,
      label: "Invoice Date",
      key: "invoice_date",
      visible: true,
      sortable: true,
      filterable: true,
      filterType: "date"
    }
  ],

  shipment_table: [
    {
      id: 1,
      label: "Shipment ID",
      key: "shipment_id",
      visible: true,
      sortable: false,
      filterable: true,
      filterType: "text"
    },
    {
      id: 2,
      label: "Origin Port",
      key: "origin_port",
      visible: true,
      sortable: true,
      filterable: true,
      filterType: "text"
    },
    {
      id: 3,
      label: "Destination Port",
      key: "destination_port",
      visible: true,
      sortable: true,
      filterable: true,
      filterType: "text"
    }
  ]
};
