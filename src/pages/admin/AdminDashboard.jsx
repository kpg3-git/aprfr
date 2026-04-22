import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/select-role");
  };

const fetchStats = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.get("http://localhost:5000/api/admin/stats", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setStats(res.data);
  } catch (err) {
    console.log(err);
    alert("Failed to load dashboard ❌");
  }
};


  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/admin-login");
    } else {
      fetchStats();
    }
  }, []);

  if (!stats)
    return (
      <div className="min-h-screen flex items-center justify-center text-white bg-black">
        Loading...
      </div>
    );

  // 📊 Charts Data
  const barData = [
    { name: "Total Books", value: stats.totalBooks },
    { name: "Borrowed", value: stats.borrowedBooks },
    { name: "Overdue", value: stats.overdueBooks },
  ];

  const pieData = [
    { name: "Available", value: stats.totalBooks - stats.borrowedBooks },
    { name: "Borrowed", value: stats.borrowedBooks },
  ];

  return (
    <div className="min-h-screen bg-black text-white p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-orange-400">
          Admin Dashboard
        </h1>

        <h2 className="text-sm text-gray-400">
          Welcome Admin 👋
        </h2>

        <button
          onClick={handleLogout}
          className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      <div className="flex gap-3 mb-6">

        {/* MANAGE BOOKS */}
        <button
          onClick={() => navigate("/admin/books")}
          className="bg-orange-500 px-4 py-2 rounded hover:bg-orange-600 transition"
        >
          Manage Books
        </button>

        {/* SEND NOTIFICATIONS */}
        <button
          onClick={() => navigate("/admin/notify")}
          className="bg-orange-500 px-4 py-2 rounded hover:bg-orange-600 transition"
        >
          Send Notifications
        </button>

      </div>

      {/* STATS CARDS */}
      <div className="grid md:grid-cols-4 gap-4">
        <div className="p-4 bg-blue-500/20 border border-blue-500 rounded">
          <h2>Total Books</h2>
          <p className="text-2xl font-bold">{stats.totalBooks}</p>
        </div>

        <div className="p-4 bg-green-500/20 border border-green-500 rounded">
          <h2>Borrowed</h2>
          <p className="text-2xl font-bold">{stats.borrowedBooks}</p>
        </div>

        <div className="p-4 bg-red-500/20 border border-red-500 rounded">
          <h2>Overdue</h2>
          <p className="text-2xl font-bold">{stats.overdueBooks}</p>
        </div>

        <div className="p-4 bg-yellow-500/20 border border-yellow-500 rounded">
          <h2>Total Users</h2>
          <p className="text-2xl font-bold">{stats.totalUsers}</p>
        </div>
      </div>

      {/* CHARTS */}
      <div className="mt-10 grid md:grid-cols-2 gap-10">

        {/* BAR CHART */}
        <div className="bg-gray-900 p-4 rounded shadow">
          <h3 className="mb-4 text-lg text-orange-300">Books Overview</h3>
          <BarChart width={400} height={300} data={barData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke="#fff" />
            <YAxis stroke="#fff" />
            <Tooltip />
            <Bar dataKey="value" />
          </BarChart>
        </div>

        {/* PIE CHART */}
        <div className="bg-gray-900 p-4 rounded shadow">
          <h3 className="mb-4 text-lg text-orange-300">Availability</h3>
          <PieChart width={400} height={300}>
            <Pie
              data={pieData}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {pieData.map((entry, index) => (
                <Cell key={index} fill={index === 0 ? "#22c55e" : "#f97316"} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;