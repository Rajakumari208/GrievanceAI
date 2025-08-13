import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const newMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, newMsg]);
    setInput("");

    try {
      const res = await axios.post(process.env.REACT_APP_API_URL + "/predict", { complaint_text: newMsg.text });
      setMessages((prev) => [...prev, { sender: "bot", text: `Forwarded to ${res.data.department}, ID: ${res.data.complaint_id}` }]);
    } catch {
      setMessages((prev) => [...prev, { sender: "bot", text: "Error contacting server" }]);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="max-w-2xl mx-auto mt-6">
      <div className="bg-white p-4 rounded-lg shadow-md h-96 overflow-y-auto">
        {messages.map((msg, i) => (
          <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`mb-3 ${msg.sender === "user" ? "text-right" : "text-left"}`}>
            <span className={`inline-block px-4 py-2 rounded-lg ${msg.sender === "user" ? "bg-blue-200" : "bg-gray-200"}`}>
              {msg.text}
            </span>
          </motion.div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="flex mt-4">
        <input value={input} onChange={(e) => setInput(e.target.value)} className="border p-2 flex-1 rounded-l-lg" placeholder="Type your complaint..." />
        <button onClick={sendMessage} className="bg-blue-600 text-white px-4 rounded-r-lg">Send</button>
      </div>
    </div>
  );
}
