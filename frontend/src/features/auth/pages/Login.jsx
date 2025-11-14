import React, { useState } from "react";
import { useAuthStore } from "../../../store/authStore";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Login() {
  const [form, setForm] = useState({ emailOrUsername: "", password: "" });
  const { loginUser, loading, error } = useAuthStore();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const success = await loginUser(form);
    if (success) {
      toast.success("Login successful!");
      navigate("/");
    } else {
      toast.error(error || "Login failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-md">
        <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
          FaceFace Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="emailOrUsername"
            value={form.emailOrUsername}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            placeholder="Email or Username"
          />
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            placeholder="Password"
          />

          <button
            className="w-full bg-blue-600 text-white py-2 rounded"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>
        {/* <p className="text-center mt-3 text-sm">
          New user?{" "}
          <Link to="/register" className="text-blue-600 font-semibold">
            Register Here
          </Link>
        </p> */}

        {error && <p className="text-red-600 text-center mt-2">{error}</p>}
      </div>
    </div>
  );
}
