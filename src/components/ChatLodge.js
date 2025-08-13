import React, { useEffect, useRef, useState } from "react";
import axios from "axios";

export default function ChatLodge() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! Please describe your complaint." },
  ]);
  const [input, setInput] = useState("");
  const [recording, setRecording] = useState(false);
  const mediaRef = useRef(null);
  const chunksRef = useRef([]);

  const api = process.env.REACT_APP_API_URL;

  const sendText = async (text) => {
    setMessages((m) => [...m, { sender: "user", text }]);

    try {
      const { data } = await axios.post(`${api}/predict`, {
        complaint_text: text,
      });
      setMessages((m) => [
        ...m,
        {
          sender: "bot",
          text: `Forwarded to ${data.department}. Complaint ID: ${data.complaint_id}`,
        },
      ]);
    } catch (e) {
      setMessages((m) => [
        ...m,
        { sender: "bot", text: "Sorry, server not reachable right now." },
      ]);
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const text = input.trim();
    setInput("");
    sendText(text);
  };

  // Simple browser mic recorder → send WAV/WEBM to backend (/voice)
  const toggleRecord = async () => {
    if (!recording) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const media = new MediaRecorder(stream);
        mediaRef.current = media;
        chunksRef.current = [];
        media.ondataavailable = (e) => chunksRef.current.push(e.data);
        media.onstop = async () => {
          const blob = new Blob(chunksRef.current, { type: "audio/webm" });
          const form = new FormData();
          form.append("file", blob, "complaint.webm");
          try {
            const { data } = await axios.post(`${api}/voice`, form, {
              headers: { "Content-Type": "multipart/form-data" },
            });
            if (data && data.text) {
              setInput(data.text);
              setMessages((m) => [...m, { sender: "bot", text: `Heard: "${data.text}" (click Send to submit)` }]);
            }
          } catch {
            setMessages((m) => [...m, { sender: "bot", text: "Voice API error." }]);
          }
        };
        media.start();
        setRecording(true);
      } catch {
        alert("Microphone permission denied.");
      }
    } else {
      mediaRef.current?.stop();
      setRecording(false);
    }
  };

  useEffect(() => {
    const box = document.getElementById("chat-scroll");
    if (box) box.scrollTop = box.scrollHeight;
  }, [messages]);

  return (
    <section className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-indigo-700">Lodge Complaint</h2>
      <p className="text-gray-600 mb-4">Type or use the mic. We’ll auto-route it.</p>

      <div id="chat-scroll" className="bg-white rounded-xl shadow p-4 h-[60vh] overflow-y-auto">
        {messages.map((m, i) => (
          <div key={i} className={`my-2 flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm shadow 
              ${m.sender === "user" ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-800"}`}>
              {m.text}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 rounded-xl border border-gray-300 bg-white px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
          placeholder="Describe your complaint…"
        />
        <button
          onClick={toggleRecord}
          className={`px-4 py-2 rounded-xl shadow text-white ${recording ? "bg-rose-600" : "bg-emerald-600"}`}
          title="Record voice"
        >
          {recording ? "Stop" : "Mic"}
        </button>
        <button
          onClick={handleSend}
          className="px-5 py-2 rounded-xl shadow bg-indigo-600 text-white hover:bg-indigo-700"
        >
          Send
        </button>
      </div>
    </section>
  );
}
