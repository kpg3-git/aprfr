import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../../pics/vel-logo.jpg";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [showForgot, setShowForgot] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [resetEmail, setResetEmail] = useState("");

  return (
    <div className="relative min-h-screen bg-black text-white flex items-center justify-center overflow-hidden">

      <img
        src={logo}
        alt="bg"
        className="absolute opacity-10 w-[400px] right-10 top-20 blur-sm animate-spin-slow"
      />

      <div className="bg-gray-900 p-8 rounded-xl shadow-xl w-full max-w-md border border-orange-500/20">

        <h2 className="text-2xl font-bold text-orange-400 mb-6 text-center">
          Admin Login
        </h2>

        {/* LOGIN */}
        {!showForgot && (
          <>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 mb-4 rounded bg-gray-800 border border-gray-700"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 mb-4 rounded bg-gray-800 border border-gray-700"
            />

            <button
              onClick={async () => {
                const res = await fetch("http://localhost:5000/api/auth/login", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ email, password, role: "admin" }),
                });

                const data = await res.json();

                if (res.ok) {
                  localStorage.setItem("token", data.token);
                  alert("Admin Login Successful ✅");
                  navigate("/admin-dashboard");
                } else {
                  alert(data.message);
                }
              }}
              className="w-full bg-orange-500 hover:bg-orange-600 py-2 rounded mb-4"
            >
              Login
            </button>

            <div className="text-right text-sm text-gray-400">
              <button
                onClick={() => setShowForgot(true)}
                className="hover:text-orange-400"
              >
                Forgot Password?
              </button>
            </div>
          </>
        )}

        {/* FORGOT PASSWORD */}
        {showForgot && (
          <>
            <h3 className="text-lg text-orange-300 mb-4 text-center">
              Reset Password
            </h3>

            <input
              type="email"
              placeholder="Enter your email"
              className="input"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
            />

            <button
              className="w-full bg-orange-500 py-2 rounded mt-3"
              onClick={async () => {
                const res = await fetch("http://localhost:5000/api/auth/forgot-password", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ email: resetEmail }),
                });

                const data = await res.json();
                alert(data.message);
                setShowForgot(false);
              }}
            >
              Send Reset Link
            </button>

            <button
              onClick={() => setShowForgot(false)}
              className="mt-3 text-sm text-gray-400 hover:text-orange-400"
            >
              ← Back to Login
            </button>
          </>
        )}

        {/* BACK */}
        <button
          onClick={() => navigate("/select-role")}
          className="mt-6 w-full border border-orange-400 py-2 rounded hover:bg-orange-400 hover:text-black"
        >
          ← Back
        </button>
      </div>

      <style>
        {`
          .input {
            width: 100%;
            padding: 12px;
            margin-bottom: 10px;
            border-radius: 6px;
            background: #1f2937;
            border: 1px solid #374151;
            color: white;
          }
        `}
      </style>
    </div>
  );
};

export default AdminLogin;