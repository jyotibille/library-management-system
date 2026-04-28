import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

import { BookOpen, ShieldCheck, LockKeyhole, UserCircle2 } from "lucide-react";

export default function Login() {
  const [data, setData] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    // Validation
    if (!data.username || !data.password) {
      setError("Please enter username and password");

      toast.error("Please enter username and password");

      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await axios.post("http://localhost:5000/auth/login", data);

      // Save JWT + Role
      localStorage.setItem("token", res.data.token);

      localStorage.setItem("role", res.data.role);

      // Success Toast
      toast.success("Login successful 🎉");

      // Redirect after delay
      setTimeout(() => {
        window.location.href = "/books";
      }, 1200);
    } catch (e: any) {
      const message =
        e?.response?.data?.message || "Invalid username or password";

      setError(message);

      // Error Toast
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 flex items-center justify-center px-4">
      {/* Main Container */}
      <div className="w-full max-w-5xl h-[580px] bg-white rounded-2xl shadow-2xl overflow-hidden grid md:grid-cols-2">
        {/* LEFT SECTION */}
        <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-indigo-300 to-blue-400 p-10 text-white relative">
          {/* Decorative Circles */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

          <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-300/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
                <BookOpen size={34} />
              </div>

              <h1 className="text-4xl font-bold tracking-wide">LibraryPro</h1>
            </div>

            {/* Heading */}
            <h2 className="text-3xl font-bold leading-snug mb-5">
              Secure Library <br />
              Management System
            </h2>

            <p className="text-indigo-50 leading-relaxed text-lg">
              Manage books, borrowing records, and users securely with JWT
              authentication and role-based access control.
            </p>
          </div>

          {/* Features */}
          <div className="space-y-5 relative z-10">
            <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/10">
              <ShieldCheck className="text-cyan-100" size={28} />

              <div>
                <h3 className="font-semibold text-lg">JWT Authentication</h3>

                <p className="text-sm text-indigo-50">
                  Secure token-based login system
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/10">
              <BookOpen className="text-cyan-100" size={28} />

              <div>
                <h3 className="font-semibold text-lg">Book Management</h3>

                <p className="text-sm text-indigo-50">
                  Add, edit, borrow and manage books
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex flex-col justify-center px-8 md:px-14 bg-white">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-indigo-100 rounded-3xl mx-auto flex items-center justify-center shadow-md mb-5">
              <BookOpen className="text-indigo-700" size={38} />
            </div>

            <h2 className="text-4xl font-bold text-gray-800">Welcome Back</h2>

            <p className="text-gray-500 mt-2">
              Login to continue to your dashboard
            </p>
          </div>

          {/* Username */}
          <div className="mb-5">
            <label className="block text-gray-600 font-medium mb-2">
              Username
            </label>

            <div className="flex items-center border border-gray-300 rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-indigo-400 focus-within:border-indigo-400 transition">
              <UserCircle2 className="text-gray-400 mr-3" size={22} />

              <input
                type="text"
                placeholder="Enter username"
                className="w-full outline-none bg-transparent text-gray-700"
                value={data.username}
                onChange={(e) =>
                  setData({
                    ...data,
                    username: e.target.value,
                  })
                }
              />
            </div>
          </div>

          {/* Password */}
          <div className="mb-5">
            <label className="block text-gray-600 font-medium mb-2">
              Password
            </label>

            <div className="flex items-center border border-gray-300 rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-indigo-400 focus-within:border-indigo-400 transition">
              <LockKeyhole className="text-gray-400 mr-3" size={22} />

              <input
                type="password"
                placeholder="Enter password"
                className="w-full outline-none bg-transparent text-gray-700"
                value={data.password}
                onChange={(e) =>
                  setData({
                    ...data,
                    password: e.target.value,
                  })
                }
              />
            </div>
          </div>

          {/* Error Box */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3 mb-5 text-center">
              {error}
            </div>
          )}

          {/* Login Button */}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-500 to-blue-400 text-white py-3 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-indigo-300/40 hover:scale-[1.01] transition duration-300 disabled:opacity-70"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Register */}
          <div className="text-center mt-6 text-sm text-gray-500">
            Don’t have an account?
            <span
              className="text-indigo-600 font-semibold ml-1 cursor-pointer hover:underline"
              onClick={() => (window.location.href = "/register")}
            >
              Register
            </span>
          </div>

          {/* Footer */}
          <p className="text-center text-xs text-gray-400 mt-8">
            © 2026 Suntel Global Library Management System
          </p>
        </div>
      </div>
    </div>
  );
}
