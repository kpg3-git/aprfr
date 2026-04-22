import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const SendNotification = () => {
  const [message, setMessage] = useState("");
  const [receiver, setReceiver] = useState(""); // optional
  const navigate = useNavigate();

  const handleSend = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/notifications",
        {
          message,
          receiver: receiver || null, // if empty → send to all
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Notification sent successfully ✅");
      setMessage("");
      setReceiver("");
    } catch (err) {
      console.error(err);
      alert("Failed to send notification ❌");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-orange-400">
          🔔 Send Notification
        </h1>

        <button
          onClick={() => navigate(-1)}
          className="bg-orange-500 px-4 py-2 rounded hover:bg-orange-600"
        >
          ⬅ Back
        </button>
      </div>

      {/* CARD */}
      <div className="max-w-2xl mx-auto bg-gray-900 p-6 rounded-xl border border-gray-700 shadow">

        {/* RECEIVER */}
        <label className="text-gray-300 mb-1 block">
          Send To (Optional)
        </label>

        <input
          type="email"
          placeholder="Enter user email (leave empty → send to all users)"
          value={receiver}
          onChange={(e) => setReceiver(e.target.value)}
          className="w-full p-3 mb-4 rounded bg-black border border-gray-700 text-white focus:border-orange-400"
        />

        {/* MESSAGE */}
        <label className="text-gray-300 mb-1 block">
          Message
        </label>

        <textarea
          rows="5"
          placeholder="Type your notification..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full p-3 rounded bg-black border border-gray-700 text-white focus:border-orange-400"
        />

        {/* BUTTON */}
        <button
          onClick={handleSend}
          className="mt-4 bg-orange-500 px-6 py-2 rounded hover:bg-orange-600"
        >
          Send Notification
        </button>

      </div>
    </div>
  );
};

export default SendNotification;