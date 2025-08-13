import React, { useEffect, useState } from "react";
import axios from "axios";
import StatusBadge from "./StatusBadge";

export default function ComplaintHistory() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const api = process.env.REACT_APP_API_URL;

  useEffect(() => {
    const load = async () => {
      try {
        // Replace "user123" with real user id from auth later
        const { data } = await axios.get(`${api}/history/user123`);
        setRows(data.history || []);
      } catch {
        setRows([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [api]);

  return (
    <section>
      <h2 className="text-2xl font-bold text-fuchsia-700">My Complaint History</h2>
      <p className="text-gray-600 mb-4">Your previously lodged complaints.</p>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Department</th>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Created</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td className="p-3" colSpan="5">Loading…</td></tr>
            ) : rows.length === 0 ? (
              <tr><td className="p-3" colSpan="5">No complaints found.</td></tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{r.id}</td>
                  <td className="p-3">{r.department}</td>
                  <td className="p-3">{r.title || r.snippet || "-"}</td>
                  <td className="p-3"><StatusBadge status={r.status} /></td>
                  <td className="p-3">{r.created_at}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}


