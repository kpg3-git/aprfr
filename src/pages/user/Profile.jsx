import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  const fetchProfile = async () => {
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

      setData(res.data);
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (!data) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-orange-400">
          👤 My Profile
        </h1>

        <button
          onClick={() => navigate("/user-dashboard")}
          className="bg-orange-500 px-4 py-2 rounded hover:bg-orange-600"
        >
          ⬅ Back
        </button>
      </div>

      {/* USER INFO CARD */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-700 mb-8">
        <h2 className="text-xl text-orange-300 mb-4">User Info</h2>

        <p className="mb-2">
          <span className="text-gray-400">Name:</span>{" "}
          <span className="font-semibold">{data.user?.name || "Not available"}</span>
        </p>

        <p>
          <span className="text-gray-400">Email:</span>{" "}
          <span className="font-semibold">{data.user.email}</span>
        </p>
      </div>

      {/* BORROWED BOOKS */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-700 mb-6">
        <h2 className="text-xl text-orange-300 mb-4">
          📚 Borrowed Books
        </h2>

        {data.borrowedBooks.length === 0 ? (
          <p className="text-gray-400">No borrowed books</p>
        ) : (
          <ul className="space-y-2">
            {data.borrowedBooks.map((book) => (
              <li
                key={book._id}
                className="bg-black p-3 rounded border border-gray-700"
              >
                {book.title}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* RESERVED BOOKS */}
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-700">
        <h2 className="text-xl text-orange-300 mb-4">
          📌 Reserved Books
        </h2>

        {data.reservedBooks.length === 0 ? (
          <p className="text-gray-400">No reserved books</p>
        ) : (
          <ul className="space-y-2">
            {data.reservedBooks.map((book) => (
              <li
                key={book._id}
                className="bg-black p-3 rounded border border-gray-700"
              >
                {book.title}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Profile;