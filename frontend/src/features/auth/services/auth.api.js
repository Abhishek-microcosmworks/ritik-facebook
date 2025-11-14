// src/features/auth/services/auth.api.js
import api from '../../../services/axios';

// ✅ Intercept requests to include token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ✅ Auth APIs
export const login = async (credentials) => {
  const res = await api.post('/auth/login', credentials);
  const token = res.data?.token;

  if (token) {
    localStorage.setItem('token', token); // save token
  }

  return res;
};

export const register = async (data) => {
  const formData = new FormData();

  Object.keys(data).forEach((key) => {
    formData.append(key, data[key]);
  });

  return api.post('/auth/register', formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};


export const logout = () => {
  return api.post('/auth/logout');
};


