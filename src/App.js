import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Landing from "./components/Landing";
import ChatLodge from "./components/ChatLodge";
import TrackComplaint from "./components/TrackComplaint";
import ComplaintHistory from "./components/ComplaintHistory";
import AdminDashboard from "./components/AdminDashboard";

export default function App() {
  return (
    <Router>
      <Navbar />
      <main className="container mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/lodge" element={<ChatLodge />} />
          <Route path="/track" element={<TrackComplaint />} />
          <Route path="/history" element={<ComplaintHistory />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </main>
    </Router>
  );
}
