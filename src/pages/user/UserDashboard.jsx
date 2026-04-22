import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const UserDashboard = () => {
  const navigate = useNavigate();

  const [userName, setUserName] = useState("Gayathri");
  const [borrowedCount, setBorrowedCount] = useState(0);
  const [notifications, setNotifications] = useState([]);

  const API_BOOKS = "http://localhost:5000/api/books";
  const API_NOTIFICATIONS = "http://localhost:5000/api/notifications";

  const token = localStorage.getItem("token");

  // FETCH DATA
useEffect(() => {
  fetchDashboard();
}, []);

const fetchDashboard = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      "http://localhost:5000/api/auth/profile",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setBorrowCount(res.data.borrowedBooks.length);
  } catch (err) {
    console.log(err);
  }
};

  const fetchBooks = async () => {
    try {
      const res = await axios.get(API_BOOKS, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const borrowed = res.data.filter(
        (b) => b.availability === "Borrowed"
      );

      setBorrowedCount(borrowed.length);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchNotifications = async () => {
    try {
      const res = await axios.get(API_NOTIFICATIONS, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setNotifications(res.data.slice(0, 3));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-orange-400">
          👤 User Dashboard
        </h1>

        <button
          onClick={() => navigate("/")}
          className="bg-red-500 px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* WELCOME */}
      <h2 className="text-xl text-gray-300 mb-6">
        Welcome👋
      </h2>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">

        {/* BORROWED COUNT */}
        <div className="bg-gray-900 p-6 rounded-xl border border-gray-700">
          <h3 className="text-orange-300 text-lg mb-2">
            📚 Borrowed Books
          </h3>
          <p className="text-3xl font-bold">{borrowedCount}</p>
        </div>

        {/* NAV CARDS */}
        <div
          onClick={() => navigate("/user/books")}
          className="cursor-pointer bg-gray-900 p-6 rounded-xl border border-gray-700 hover:border-orange-400 hover:scale-105 transition"
        >
          <h3 className="text-orange-300 text-lg mb-2">
            🔍 Browse Books
          </h3>
          <p className="text-gray-400">Find and explore books</p>
        </div>

        <div
          onClick={() => navigate("/profile")}
          className="cursor-pointer bg-gray-900 p-6 rounded-xl border border-gray-700 hover:border-orange-400 hover:scale-105 transition"
        >
          <h3 className="text-orange-300 text-lg mb-2">
            👤 My Profile
          </h3>
          <p className="text-gray-400">Manage your account</p>
        </div>

      </div>

      {/* NOTIFICATIONS PREVIEW */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-700">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-orange-300 text-lg">
            🔔 Recent Notifications
          </h3>

          <button
            onClick={() => navigate("/notifications")}
            className="text-sm text-orange-400 hover:underline"
          >
            View All
          </button>
        </div>

        {notifications.length === 0 ? (
          <p className="text-gray-400">No notifications</p>
        ) : (
          <ul className="space-y-3">
            {notifications.map((n, i) => (
              <li
                key={i}
                className="bg-black p-3 rounded border border-gray-700"
              >
                <p>{n.message}</p>
                <p className="text-xs text-gray-500">
                  {new Date(n.createdAt).toLocaleString()}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

    </div>
  );
};

export default UserDashboard;