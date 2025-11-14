//src/store/authStore.js
import { create } from "zustand";
import { login, logout } from "../features/auth/services/auth.api";
import { getCurrentUser, updateProfile } from "../features/users/services/user.api";

export const useAuthStore = create((set) => ({
  user: null,
  loading: true,
  error: null,

  registerUser: async (payload) => {
    set({ loading: true, error: null });
    try {
      await register(payload);
      set({ loading: false });
      return true;
    } catch (err) {
      set({
        user: null,
        loading: false,
        error: err.response?.data?.message || "Registration failed",
      });
      return false;
    }
  },


  // Load user from token
  loadUser: async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      return set({ user: null, loading: false });
    }

    try {
      const res = await getCurrentUser();
      set({ user: res.data, loading: false });
    } catch (err) {
      localStorage.removeItem("token");
      set({ user: null, loading: false });
    }
  },

  // Login
  loginUser: async (payload) => {
    set({ loading: true, error: null });
    try {
      await login(payload); // token saved in backend API
      const res = await getCurrentUser(); // fetch user info
      set({ user: res.data, loading: false });
      return true;
    } catch (err) {
      set({
        user: null,
        loading: false,
        error: err.response?.data?.message || "Login failed",
      });
      return false;
    }
  },

  // Logout
  logoutUser: async () => {
    try {
      await logout();
    } catch (err) {}

    localStorage.removeItem("token");
    set({ user: null });
  },

}));

