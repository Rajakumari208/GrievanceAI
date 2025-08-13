import React, { useState } from "react";
import axios from "axios";
import StatusBadge from "./StatusBadge";

export default function TrackComplaint() {
  const [id, setId] = useState("");
  const [data, setData] = useState(null);
  const api = process.env.REACT_APP_API_URL;

  const fetchStatus = async () => {
    if (!id.trim()) return alert("Enter Complaint ID");
    try {
      const res = await axios.get(`${api}/track/${id.trim()}`);
      setData(res.data); // expect {status, department, created_at, updates: []}
    } catch {
      setData({ error: "Not found or server error." });
    }
  };

  return (
    <section className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-emerald-700">Track Complaint</h2>
      <p className="text-gray-600 mb-4">Check live status with your Complaint ID.</p>

      <div className="flex gap-2">
        <input
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="e.g., CMP-2025-000123"
          className="flex-1 rounded-xl border bg-white px-4 py-2 focus:ring-2 focus:ring-emerald-400 outline-none"
        />
        <button onClick={fetchStatus} className="px-5 py-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700">
          Track
        </button>
      </div>

      {data && (
        <div className="mt-6 bg-white rounded-xl shadow p-4">
          {data.error ? (
            <p className="text-rose-600">{data.error}</p>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Complaint ID</p>
                  <p className="font-semibold">{id}</p>
                </div>
                <StatusBadge status={data.status || "Pending"} />
              </div>
              <div className="mt-4 grid sm:grid-cols-2 gap-4 text-sm">
                <div><span className="text-gray-500">Department:</span> <b>{data.department || "-"}</b></div>
                <div><span className="text-gray-500">Created:</span> <b>{data.created_at || "-"}</b></div>
              </div>
              {Array.isArray(data.updates) && data.updates.length > 0 && (
                <div className="mt-4">
                  <p className="text-gray-600 mb-2">Timeline</p>
                  <ul className="space-y-2">
                    {data.updates.map((u, idx) => (
                      <li key={idx} className="bg-gray-50 border rounded-lg p-2">
                        <div className="text-xs text-gray-500">{u.time}</div>
                        <div className="text-sm">{u.note}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}

