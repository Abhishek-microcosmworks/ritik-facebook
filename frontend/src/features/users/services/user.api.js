//src/features/users/services/user.api.js
import api from "../../../services/axios";

export const getCurrentUser = () => api.get('/users/me');

export const updateProfile = (formData) =>
    api.put('/users/edit', formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });