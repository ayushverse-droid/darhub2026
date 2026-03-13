import React from "react";

const DynamicTables = ({ columns, onEdit, onDelete }) => {
  if (!columns.length) return <p>No Data</p>;

  const headers = Object.keys(columns[0]);

  return (
    <table border="1" cellPadding="8" style={{ marginTop: 20 }}>
      <thead>
        <tr>
          {headers.map((h) => (
            <th key={h}>{h}</th>
          ))}
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {columns.map((col) => (
          <tr key={col.id}>
            {headers.map((h) => (
              <td key={h}>{String(col[h])}</td>
            ))}
            <td>
              <button onClick={() => onEdit(col)}>Edit</button>
              <button onClick={() => onDelete(col.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default DynamicTables;
