import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// Auth
export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser = (data) => API.post('/auth/login', data);
export const getMe = () => API.get('/auth/me');
export const updateProfile = (data) => API.put('/auth/update-profile', data);
export const changePassword = (data) => API.put('/auth/change-password', data);

// Temples
export const getTemples = (params) => API.get('/temples', { params });
export const getTemple = (id) => API.get(`/temples/${id}`);
export const createTemple = (data) => API.post('/temples', data);
export const updateTemple = (id, data) => API.put(`/temples/${id}`, data);
export const deleteTemple = (id) => API.delete(`/temples/${id}`);

// Slots
export const getSlotsByTemple = (templeId, date) => API.get(`/slots/temple/${templeId}`, { params: { date } });
export const getSlot = (id) => API.get(`/slots/${id}`);
export const createSlot = (data) => API.post('/slots', data);
export const updateSlot = (id, data) => API.put(`/slots/${id}`, data);
export const deleteSlot = (id) => API.delete(`/slots/${id}`);
export const getAllSlots = () => API.get('/slots');

// Bookings
export const createBooking = (data) => API.post('/bookings', data);
export const getUserBookings = () => API.get('/bookings/my-bookings');
export const getBooking = (id) => API.get(`/bookings/${id}`);
export const cancelBooking = (id) => API.put(`/bookings/${id}/cancel`);
export const getAllBookings = (params) => API.get('/bookings/all', { params });

// Donations
export const createDonation = (data) => API.post('/donations', data);
export const getUserDonations = () => API.get('/donations/my-donations');
export const getAllDonations = () => API.get('/donations/all');
export const getTempleDonations = (templeId) => API.get(`/donations/temple/${templeId}`);

// Admin
export const getDashboardStats = () => API.get('/admin/dashboard');
export const getAllUsers = () => API.get('/admin/users');
export const updateUserRole = (id, role) => API.put(`/admin/users/${id}/role`, { role });
export const toggleUserStatus = (id) => API.put(`/admin/users/${id}/toggle-status`);

export default API;
