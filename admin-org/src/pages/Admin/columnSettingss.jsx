import React, { useEffect, useState } from "react";
import { columnApi } from "../../api/columnApi";
import DynamicTable from "./DynamicTables";

const initialForm = {
  module: "",
  label: "",
  key: "",
  characters: 0,
  is_sortable: false,
  is_filterable: false,
  filter_type: ""
};

const ColumnSettingsPage = () => {
  const [columns, setColumns] = useState([]);
  const [form, setForm] = useState(initialForm);

  const loadColumns = async () => {
    const data = await columnApi.getAll();
    setColumns(data);
  };

  useEffect(() => {
    loadColumns();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.id) {
      await columnApi.update(form.id, form);
    } else {
      await columnApi.create(form);
    }

    setForm(initialForm);
    loadColumns();
  };

  const handleEdit = (col) => {
    setForm(col);
  };

  const handleDelete = async (id) => {
    await columnApi.delete(id);
    loadColumns();
  };

  // 🔥 Sample Data for Dynamic Rendering
  const sampleData = [
    { name: "Anish", email: "anish@gmail.com", role: "Admin" },
    { name: "Rahul", email: "rahul@gmail.com", role: "User" }
  ];

  // Filter columns for module "User"
  const userColumns = columns.filter(col => col.module === "User");

  return (
    <div style={{ padding: 30 }}>
      <h2>Column Settings</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
          placeholder="Module"
          value={form.module}
          onChange={(e) => setForm({ ...form, module: e.target.value })}
          required
        />

        <input
          placeholder="Label"
          value={form.label}
          onChange={(e) => setForm({ ...form, label: e.target.value })}
          required
        />

        <input
          placeholder="Key"
          value={form.key}
          onChange={(e) => setForm({ ...form, key: e.target.value })}
          required
        />

        <input
          type="number"
          placeholder="Characters"
          value={form.characters}
          onChange={(e) =>
            setForm({ ...form, characters: Number(e.target.value) })
          }
        />

        <label>
          Sortable
          <input
            type="checkbox"
            checked={form.is_sortable}
            onChange={(e) =>
              setForm({ ...form, is_sortable: e.target.checked })
            }
          />
        </label>

        <label>
          Filterable
          <input
            type="checkbox"
            checked={form.is_filterable}
            onChange={(e) =>
              setForm({ ...form, is_filterable: e.target.checked })
            }
          />
        </label>

        <input
          placeholder="Filter Type"
          value={form.filter_type}
          onChange={(e) =>
            setForm({ ...form, filter_type: e.target.value })
          }
        />

        <button type="submit">
          {form.id ? "Update Column" : "Create Column"}
        </button>
      </form>

      {/* CRUD TABLE */}
      <DynamicTable
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <hr style={{ margin: "40px 0" }} />

      {/* 🔥 Dynamic Table Based on DB Settings */}
      <h3>Dynamic User Table (Driven by Column Settings)</h3>

      {userColumns.length === 0 ? (
        <p>No User module columns found. Create some first.</p>
      ) : (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              {userColumns.map(col => (
                <th key={col.key}>{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sampleData.map((row, i) => (
              <tr key={i}>
                {userColumns.map(col => (
                  <td key={col.key}>
                    {row[col.key] || "-"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ColumnSettingsPage;
