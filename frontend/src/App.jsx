import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./features/home/pages/Home";
import Login from "./features/auth/pages/Login";
import Profile from "./features/users/pages/Profile";
import { useEffect } from "react";
import { useAuthStore } from "./store/authStore";
import { Register } from "./features/auth";

export default function App() {
  const { user, loading, loadUser } = useAuthStore();

  useEffect(() => {
    loadUser();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={user ? <Home /> : <Navigate to="/login" />} />
      <Route path="/users/me" element={user ? <Profile /> : <Navigate to="/login" />} />
    </Routes>
  );
}
