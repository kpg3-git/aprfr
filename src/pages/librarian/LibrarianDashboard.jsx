import { useNavigate } from "react-router-dom";

const LibrarianDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-orange-400">
          📚 Librarian Dashboard
        </h1>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            navigate("/select-role");
          }}
          className="bg-red-500 px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* WELCOME SECTION */}
      <div className="mb-10">
        <h2 className="text-xl text-gray-300">
          Manage your library efficiently 🚀
        </h2>
      </div>

      {/* CARDS */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* MANAGE BOOKS */}
        <div
          onClick={() => navigate("/admin/books")}
          className="cursor-pointer bg-gray-900 p-6 rounded-xl border border-gray-700 hover:border-orange-400 hover:scale-105 transition"
        >
          <h2 className="text-xl font-semibold text-orange-300 mb-2">
            📖 Manage Books
          </h2>
          <p className="text-gray-400">
            Add, edit, delete and manage all books in the library.
          </p>
        </div>

        {/* NOTIFICATIONS */}
        <div
          onClick={() => navigate("/admin/notify")}
          className="cursor-pointer bg-gray-900 p-6 rounded-xl border border-gray-700 hover:border-orange-400 hover:scale-105 transition"
        >
          <h2 className="text-xl font-semibold text-orange-300 mb-2">
            🔔 Notifications
          </h2>
          <p className="text-gray-400">
            Send alerts, overdue reminders, and updates to users.
          </p>
        </div>

      </div>
    </div>
  );
};

export default LibrarianDashboard;