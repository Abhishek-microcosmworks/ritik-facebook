import React, { useState } from "react";
import { useAuthStore } from "../../../store/authStore";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
  });

  const [profilePic, setProfilePic] = useState(null);
  const [preview, setPreview] = useState(null);

  const { registerUser, loading, error } = useAuthStore();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    setProfilePic(file);
    if (file) setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      ...form,
      profile_pic: profilePic,
    };

    const success = await registerUser(data);

    if (success) {
      toast.success("Registration successful!");
      navigate("/login");
    } else {
      toast.error(error || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center ">
      <div className="w-full max-w-md backdrop-blur-lg bg-white/20 border border-white/30 shadow-xl rounded-2xl p-8">

        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
          Create an Account
        </h2>

        {/* Profile preview */}
        <div className="flex justify-center mb-4">
          <label className="cursor-pointer relative">
            <img
              src={
                preview ||
                "https://cdn-icons-png.flaticon.com/512/847/847969.png"
              }
              alt="profile"
              className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
            />
            <input
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
            />
            <span className="absolute bottom-0 right-0 bg-blue-600 text-white text-xs px-2 py-1 rounded-full shadow">
              Upload
            </span>
          </label>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Input Wrapper */}
          <div className="relative">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/70 border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-300 outline-none transition"
              placeholder="Full Name"
            />
          </div>

          <div className="relative">
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/70 border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-300 outline-none transition"
              placeholder="Username"
            />
          </div>

          <div className="relative">
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/70 border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-300 outline-none transition"
              placeholder="Email"
            />
          </div>

          <div className="relative">
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/70 border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-300 outline-none transition"
              placeholder="Password"
            />
          </div>

          <button
            disabled={loading}
            className="w-full py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 active:scale-95 transition font-semibold"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        <p className="text-center mt-4 text-sm text-gray-700">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-700 font-semibold">
            Login
          </Link>
        </p>

        {error && (
          <p className="text-red-600 text-center mt-2 font-medium">{error}</p>
        )}
      </div>
    </div>
  );
}
