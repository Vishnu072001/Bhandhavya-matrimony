// frontend/src/services/api.js
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// 🔹 Add Auth Token automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// =========================
// AUTH SERVICES
// =========================
export const authService = {
  // Admin Login
  adminLogin: async (credentials) => {
    const res = await api.post('/admin/login', credentials);
    if (res.data.token) {
      localStorage.setItem('token', res.data.token);
      localStorage.setItem(
        'adminAuth',
        JSON.stringify({
          timestamp: new Date().getTime(),
          username: credentials.username,
        })
      );
    }
    return res.data;
  },

  // Admin: Update Credentials (Username/Password)
  updateAdminCredentials: async (data) => {
  const token = localStorage.getItem("token");
  const res = await api.put("/admin/update-credentials", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
},


  // User Registration
  register: async (data) => {
    const res = await api.post('/users/register', data);
    return res.data;
  },

  // User Login
  login: async (credentials) => {
    const res = await api.post('/users/login', credentials);
    return res.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('adminAuth');
    localStorage.removeItem('userAuth');
  },
};

// =========================
// USER SERVICES
// =========================
export const userService = {
  getProfile: async () => {
    const res = await api.get('/users/profile');
    return res.data;
  },
  updateProfile: async (data) => {
    const res = await api.put('/users/profile', data);
    return res.data;
  },
  uploadPhoto: async (photoFile) => {
    const formData = new FormData();
    formData.append('photo', photoFile);
    const res = await api.post('/users/profile/photo', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  },
  searchMatches: async () => {
    const res = await api.get('/users/matches');
    return res.data;
  },
};

// =========================
// ADMIN SERVICES
// =========================
export const adminService = {
  getDashboardStats: async () => {
    const res = await api.get('/admin/dashboard');
    return res.data;
  },

  getPendingVerifications: async () => {
    const res = await api.get('/admin/pending-verifications');
    return res.data;
  },

  verifyUser: async (userId) => {
    const res = await api.put(`/admin/verify-user/${userId}`);
    return res.data;
  },

  deleteUser: async (userId) => {
    const res = await api.delete(`/admin/delete-user/${userId}`);
    return res.data;
  },
};

export default api;
