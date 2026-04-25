import React, { useState } from "react";
import axios from "axios";

function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]); // all messages

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };

    // Show user message immediately
    setMessages(prev => [...prev, userMsg]);
    setInput("");

    const res = await axios.post("http://localhost:5000/chat", {
      message: input
    });

    const aiMsg = { role: "ai", text: res.data.reply };

    // Add AI reply
    setMessages(prev => [...prev, aiMsg]);
  };

  return (
    <div className="flex flex-col justify-center items-center w-full h-screen bg-gray-900 text-white">
       <h1 className="text-2xl font-semibold mb-3">CHATGPT-CLONE</h1>
      {/* Chat box */}
      <div className="w-10/12 h-4/5 overflow-y-auto border border-gray-700 p-4 rounded">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`my-2 flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`px-4 py-2 rounded-xl max-w-md ${
                msg.role === "user" ? "bg-blue-500" : "bg-gray-700"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div className="w-10/12 flex mt-4">
        <input
          className="flex-1 p-3 rounded-l-lg text-white"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type a message..."
        />
        <button
          onClick={sendMessage}
          className="bg-blue-500 px-6 rounded-r-lg cursor-pointer"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default App;
