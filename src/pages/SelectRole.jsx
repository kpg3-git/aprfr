import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import logo from "../../pics/vel-logo.jpg";

const SelectRole = () => {
  const navigate = useNavigate();

  const texts = [
    "Smart Digital Library",
    "Manage Books Easily",
    "Track Borrow & Returns",
    "Role-Based Access System",
  ];

  const [textIndex, setTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (charIndex < texts[textIndex].length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + texts[textIndex][charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 50);

      return () => clearTimeout(timeout);
    } else {
      setTimeout(() => {
        setCharIndex(0);
        setDisplayText("");
        setTextIndex((prev) => (prev + 1) % texts.length);
      }, 1500);
    }
  }, [charIndex, textIndex]);

  return (
    <div className="relative min-h-screen bg-black text-white flex flex-col items-center justify-center overflow-hidden">

      {/* Background Logo */}
      <img
        src={logo}
        alt="bg"
        className="absolute opacity-10 w-[400px] right-10 top-20 blur-sm animate-spin-slow"
      />

      {/* Glow Effect */}
      <div className="absolute left-0 top-40 w-[300px] h-[300px] bg-orange-500 opacity-10 blur-3xl rounded-full"></div>

      {/* Title */}
      <h1 className="text-4xl font-bold text-orange-400 mb-4 animate-slideUp">
        Select Your Role
      </h1>

      {/* Typing Text */}
      <p className="text-gray-400 mb-10 h-6">
        {displayText}
        <span className="animate-pulse">|</span>
      </p>

      {/* Layout */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-12 px-6">

        {/* LEFT SIDE */}
        <div className="max-w-md text-center md:text-left animate-slideUp">
          <h2 className="text-2xl font-bold text-orange-400 mb-4">
            Welcome to VEL Library
          </h2>

          <p className="text-gray-400 mb-4">
            Choose your role to continue. Access features tailored for users,
            librarians, and administrators.
          </p>

          <ul className="text-gray-500 space-y-2 text-sm">
            <li>✔ Easy book tracking</li>
            <li>✔ Smart borrowing system</li>
            <li>✔ Real-time notifications</li>
            <li>✔ Role-based access</li>
          </ul>
        </div>

        {/* RIGHT SIDE */}
        <div className="grid gap-6 w-full max-w-md">

          {/* User */}
          <div
            onClick={() => navigate("/user-login")}
            className="cursor-pointer bg-gray-900 p-6 rounded-xl shadow-lg border border-orange-500/20 hover:scale-105 hover:border-orange-400 transition duration-300 text-center"
          >
            <h2 className="text-xl font-semibold mb-2">👤 User</h2>
            <p className="text-gray-400 text-sm">
              Browse books, borrow, return, and manage your reading.
            </p>
          </div>

          {/* Librarian */}
          <div
            onClick={() => navigate("/librarian-login")}
            className="cursor-pointer bg-gray-900 p-6 rounded-xl shadow-lg border border-orange-500/20 hover:scale-105 hover:border-orange-400 transition duration-300 text-center"
          >
            <h2 className="text-xl font-semibold mb-2">📚 Librarian</h2>
            <p className="text-gray-400 text-sm">
              Manage books, users, and library operations efficiently.
            </p>
          </div>

          {/* Admin */}
          <div
            onClick={() => navigate("/admin-login")}
            className="cursor-pointer bg-gray-900 p-6 rounded-xl shadow-lg border border-orange-500/20 hover:scale-105 hover:border-orange-400 transition duration-300 text-center"
          >
            <h2 className="text-xl font-semibold mb-2">⚙️ Admin</h2>
            <p className="text-gray-400 text-sm">
              Full control over system settings and management.
            </p>
          </div>

        </div>
      </div>

      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="mt-10 border border-orange-400 text-orange-400 px-6 py-2 rounded-lg hover:bg-orange-400 hover:text-black transition"
      >
        ← Back to Home
      </button>

    </div>
  );
};

export default SelectRole;