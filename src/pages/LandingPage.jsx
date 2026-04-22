import { useNavigate } from "react-router-dom";
import { useState } from "react";
import logo from "../../pics/vel-logo.jpg";

const LandingPage = () => {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null);

  const features = [
    {
      title: "📖 Book Management",
      desc: "Add, update, and organize books efficiently in the system.",
    },
    {
      title: "🔄 Borrow & Return",
      desc: "Users can borrow and return books with proper tracking.",
    },
    {
      title: "🔔 Notifications",
      desc: "Get alerts for due dates, returns, and new books.",
    },
    {
      title: "📌 Book Reservation",
      desc: "Reserve books in advance when unavailable.",
    },
    {
      title: "👤 User Profiles",
      desc: "Manage user data, history, and activity.",
    },
    {
      title: "⭐ Reviews & Ratings",
      desc: "Users can rate and review books they read.",
    },
  ];

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">

      {/* Background Logo */}
      <img
        src={logo}
        alt="bg"
        className="absolute opacity-10 w-[500px] top-20 right-10 blur-sm animate-spin-slow"
      />

      {/* Navbar */}
      <div className="top-0 z-50 backdrop-blur-md bg-black/60 border-b border-orange-500/20 shadow-lg flex justify-between items-center px-8 py-4 sticky">

        <div className="flex items-center gap-3">
          <img src={logo} alt="logo" className="w-10 h-10 rounded-full" />
          <h1 className="text-2xl font-bold text-orange-400 tracking-wide">
            VEL LIBRARY
          </h1>
        </div>

        <button
          onClick={() => navigate("/select-role")}
          className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded transition transform hover:scale-105"
        >
          Login
        </button>
      </div>

      {/* Hero */}
      <div className="flex flex-col items-center text-center mt-20 px-6 z-10 relative animate-slideUp">

        <h2 className="text-4xl md:text-6xl font-bold mb-6 text-orange-400">
          Welcome to VEL LIBRARY
        </h2>

        <p className="max-w-2xl text-lg text-gray-300 mb-8">
          Discover, manage, and explore books with ease. Your smart digital library solution.
        </p>

        <div className="flex gap-4">

          <button
            onClick={() => navigate("/select-role")}
            className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-semibold transition transform hover:scale-110"
          >
            Get Started
          </button>

          <button
            onClick={() => window.scrollTo({ top: 600, behavior: "smooth" })}
            className="border border-orange-400 text-orange-400 px-6 py-3 rounded-lg hover:bg-orange-400 hover:text-black transition"
          >
            Explore
          </button>

        </div>
      </div>

      {/* Features */}
      <div className="bg-gray-900 text-white mt-24 py-12 px-6 rounded-t-3xl">

        <h3 className="text-3xl font-bold text-center mb-10 text-orange-400">
          Features
        </h3>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

          {features.map((item, index) => (
            <div
              key={index}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
              className="relative bg-gray-800 p-6 rounded shadow transition duration-300 hover:scale-110 hover:bg-gray-700 cursor-pointer"
            >
              <p className="text-lg font-semibold">{item.title}</p>

              {/* Hover Description */}
              {hovered === index && (
                <div className="absolute top-0 left-0 w-full h-full bg-black/90 flex items-center justify-center text-center p-4 rounded transition">
                  <p className="text-sm text-orange-300">{item.desc}</p>
                </div>
              )}
            </div>
          ))}

        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-black text-white py-12 px-6">

        <h3 className="text-3xl font-bold text-center mb-10 text-orange-400">
          What Our Readers Say
        </h3>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

          {[
            {
              text: "This system helped me track all my books easily!",
              user: "Student",
              stars: "⭐⭐⭐⭐⭐",
            },
            {
              text: "Borrowing books is now super simple and fast.",
              user: "Reader",
              stars: "⭐⭐⭐⭐",
            },
            {
              text: "Best digital library experience ever!",
              user: "User",
              stars: "⭐⭐⭐⭐⭐",
            },
          ].map((t, i) => (
            <div
              key={i}
              className="bg-gray-900 p-6 rounded shadow hover:scale-105 transition"
            >
              <p>"{t.text}"</p>
              <p className="mt-2">{t.stars}</p>
              <p className="mt-1 text-gray-400">– {t.user}</p>
            </div>
          ))}

        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-950 text-gray-300 py-8 px-6 text-center">

        <p className="mb-2">
          <strong>Contact Us:</strong> vellibrary@email.com
        </p>

        <p className="mb-2">
          <strong>Address:</strong> Chennai, Tamil Nadu, India
        </p>

        <p>© 2026 VEL LIBRARY. All Rights Reserved.</p>

      </div>

    </div>
  );
};

export default LandingPage;