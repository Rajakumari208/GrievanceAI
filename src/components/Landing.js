import React from "react";
import { Link } from "react-router-dom";

const tiles = [
  {
    title: "Lodge Complaint",
    desc: "Type or speak your issue. We’ll auto-route it to the right department.",
    to: "/lodge",
    bg: "from-indigo-500 to-sky-500",
  },
  {
    title: "Track Complaint",
    desc: "Check the live status of your complaint using your Complaint ID.",
    to: "/track",
    bg: "from-emerald-500 to-teal-500",
  },
  {
    title: "My History",
    desc: "See all your previous complaints and their status in one place.",
    to: "/history",
    bg: "from-fuchsia-500 to-rose-500",
  },
  {
    title: "Admin Panel",
    desc: "For officers: filter, review, and update complaint statuses.",
    to: "/admin",
    bg: "from-amber-500 to-orange-500",
  },
];

export default function Landing() {
  return (
    <section>
      <div className="text-center mt-6">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-emerald-600">
          Welcome to GrievanceAI
        </h1>
        <p className="mt-3 text-gray-700">
          AI-powered public grievance lodging, auto-routing & tracking platform.
        </p>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">
        {tiles.map((t) => (
          <Link
            key={t.title}
            to={t.to}
            className={`rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition transform hover:-translate-y-1 bg-gradient-to-br ${t.bg}`}
          >
            <h3 className="text-2xl font-semibold">{t.title}</h3>
            <p className="mt-2 text-white/90">{t.desc}</p>
            <div className="mt-4 inline-block bg-white/20 px-4 py-2 rounded-full text-sm">
              Open →
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
