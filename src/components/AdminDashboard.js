import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import StatusBadge from "./StatusBadge";

const DEPARTMENTS = [
  "Water Board",
  "Electricity",
  "Roads & Transport",
  "Health & Sanitation",
  "Municipality",
  "Education",
  "Police",
  "Revenue",
];

const STATUSES = ["Pending", "In Progress", "Resolved", "Rejected"];

export default function AdminDashboard() {
  const [rows, setRows] = useState([]);
  const [dept, setDept] = useState("");
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(false);

  const api = process.env.REACT_APP_API_URL;

  const load = async () => {
    try {
      const params = {};
      if (dept) params.department = dept;
      if (status) params.status = status;
      const { data } = await axios.get(`${api}/admin/complaints`, { params });
      setRows(data.complaints || []);
    } catch {
      setRows([]);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line
  }, []);

  const filtered = useMemo(() => {
    if (!search) return rows;
    return rows.filter(
      (r) =>
        (r.id && r.id.toLowerCase().includes(search.toLowerCase())) ||
        (r.title && r.title.toLowerCase().includes(search.toLowerCase())) ||
        (r.department && r.department.toLowerCase().includes(search.toLowerCase()))
    );
  }, [rows, search]);

  const applyFilters = async () => {
    await load();
  };

  const updateStatus = async (id, newStatus) => {
    setBusy(true);
    try {
      await axios.patch(`${api}/admin/complaints/${id}`, { status: newStatus });
      await load();
    } catch {
      alert("Failed to update.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section>
      <h2 className="text-2xl font-bold text-indigo-700">Admin Dashboard</h2>
      <p className="text-gray-600 mb-4">Review & manage complaints.</p>

      <div className="bg-white rounded-xl shadow p-4 mb-4 grid md:grid-cols-4 gap-3">
        <select value={dept} onChange={(e) => setDept(e.target.value)} className="rounded-lg border px-3 py-2">
          <option value="">All Departments</option>
          {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>

        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-lg border px-3 py-2">
          <option value="">All Statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by ID / title / department"
          className="rounded-lg border px-3 py-2"
        />

        <button onClick={applyFilters} className="rounded-lg bg-indigo-600 text-white px-4 py-2 hover:bg-indigo-700">
          Apply Filters
        </button>
      </div>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">User</th>
              <th className="p-3 text-left">Department</th>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td className="p-3" colSpan="6">No complaints found.</td></tr>
            ) : (
              filtered.map((r) => (
                <tr key={r.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{r.id}</td>
                  <td className="p-3">{r.user_id || "-"}</td>
                  <td className="p-3">{r.department}</td>
                  <td className="p-3">{r.title || r.snippet || "-"}</td>
                  <td className="p-3"><StatusBadge status={r.status} /></td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      {STATUSES.map((s) => (
                        <button
                          key={s}
                          disabled={busy}
                          onClick={() => updateStatus(r.id, s)}
                          className={`px-3 py-1 rounded-full border text-xs hover:shadow 
                            ${s === "Resolved" ? "bg-emerald-100 border-emerald-400 text-emerald-700"
                              : s === "In Progress" ? "bg-sky-100 border-sky-400 text-sky-700"
                              : s === "Rejected" ? "bg-rose-100 border-rose-400 text-rose-700"
                              : "bg-amber-100 border-amber-400 text-amber-700"}`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
