import React from "react";

export default function StatusBadge({ status = "Pending" }) {
  const map = {
    Pending: "bg-amber-100 text-amber-700",
    "In Progress": "bg-sky-100 text-sky-700",
    Resolved: "bg-emerald-100 text-emerald-700",
    Rejected: "bg-rose-100 text-rose-700",
  };
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${map[status] || "bg-gray-100 text-gray-700"}`}>
      {status}
    </span>
  );
}
