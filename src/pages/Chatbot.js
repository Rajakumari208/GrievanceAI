import { useState } from 'react';
import axios from 'axios';

export default function Chatbot() {
  const [input, setInput] = useState('');
  const [conversation, setConversation] = useState([]);
  const [loading, setLoading] = useState(false);

  // Handle sending complaint text to backend
  const handleSend = async () => {
    if (!input.trim()) {
      alert("Please enter a complaint.");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(`${process.env.REACT_APP_API_BASE_URL}/predict`, {
        complaint_text: input,
      });

      const { department, complaint_id } = res.data;

      // Update conversation history
      setConversation(prev => [
        ...prev,
        { user: input, bot: `Your complaint has been forwarded to ${department}. Complaint ID: ${complaint_id}` }
      ]);

      setInput('');
    } catch (err) {
      alert("Error contacting server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Placeholder for voice input
  const handleVoiceInput = () => {
    alert("Voice input feature coming soon!");
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Chat with GrievanceAI</h2>

      {/* Conversation bubbles */}
      <div className="space-y-4 mb-6">
        {conversation.map((msg, index) => (
          <div key={index}>
            <div className="bg-gray-200 p-3 rounded-lg text-left">
              <strong>You:</strong> {msg.user}
            </div>
            <div className="bg-blue-100 p-3 rounded-lg text-left">
              <strong>Bot:</strong> {msg.bot}
            </div>
          </div>
        ))}
      </div>

      {/* Input area */}
      <div className="flex items-center space-x-2">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type your complaint..."
          className="flex-grow border p-2 rounded"
        />
        <button
          onClick={handleVoiceInput}
          className="bg-gray-300 px-3 py-2 rounded hover:bg-gray-400"
          title="Voice input"
        >
          🎤
        </button>
        <button
          onClick={handleSend}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          {loading ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
}

