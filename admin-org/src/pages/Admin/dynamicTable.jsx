import React, { useMemo, useState } from "react";

const DynamicTable = ({ data, config }) => {
  const [page, setPage] = useState(1);
  const visibleColumns = config.columns.filter(c => c.visible);

  const paginatedData = useMemo(() => {
    const start = (page - 1) * config.rowsPerPage;
    return data.slice(start, start + config.rowsPerPage);
  }, [data, page, config.rowsPerPage]);

  return (
    <div className="bg-white border rounded-md p-3">
      {config.enableSearch && (
        <input
          placeholder="Search"
          className="mb-2 border px-2 py-1 rounded text-sm w-64"
        />
      )}

      <table className="w-full border border-gray-200 text-[13px]">
        <thead className="bg-[#f4f7fb]">
          <tr>
            {visibleColumns.map(col => (
              <th
                key={col.key}
                className="px-3 py-2 border-r text-left font-semibold text-gray-700"
              >
                {col.label}
                {config.enableSort && (
                  <span className="ml-1 text-blue-600 text-xs">⇅</span>
                )}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {paginatedData.map((row, i) => (
            <tr key={i} className="border-t hover:bg-[#f1f5fb]">
              {visibleColumns.map(col => (
                <td key={col.key} className="px-3 py-2 border-r">
                  {row[col.key] || "..."}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-between mt-3 text-sm">
        <button
          disabled={page === 1}
          onClick={() => setPage(p => p - 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span>Page {page}</span>

        <button
          onClick={() => setPage(p => p + 1)}
          className="px-3 py-1 border rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default DynamicTable;
