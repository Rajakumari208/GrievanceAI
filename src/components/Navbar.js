import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  const NavLink = ({ to, label }) => (
    <Link
      to={to}
      className={`px-3 py-2 rounded-md text-sm font-medium transition ${
        loc.pathname === to
          ? "bg-white/20 text-white"
          : "text-white/90 hover:bg-white/20 hover:text-white"
      }`}
      onClick={() => setOpen(false)}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-indigo-600 via-sky-600 to-emerald-600 shadow-lg">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-white text-xl font-bold tracking-wide">
          GrievanceAI
        </Link>
        <nav className="hidden md:flex items-center space-x-2">
          <NavLink to="/" label="Dashboard" />
          <NavLink to="/lodge" label="Lodge" />
          <NavLink to="/track" label="Track" />
          <NavLink to="/history" label="My History" />
          <NavLink to="/admin" label="Admin" />
        </nav>
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-2xl"
          aria-label="menu"
        >
          ☰
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-indigo-700/90 backdrop-blur">
          <div className="container mx-auto px-4 py-3 space-y-2">
            <NavLink to="/" label="Dashboard" />
            <NavLink to="/lodge" label="Lodge" />
            <NavLink to="/track" label="Track" />
            <NavLink to="/history" label="My History" />
            <NavLink to="/admin" label="Admin" />
          </div>
        </div>
      )}
    </header>
  );
}
