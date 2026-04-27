import axios from 'axios';
import toast from 'react-hot-toast';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

export const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('rootcrush_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('rootcrush_token');
      localStorage.removeItem('rootcrush_user');
      toast.error('Session expired. Please login again.');
      window.location.href = '/login';
    } else if (!error.response) {
      toast.error('Cannot connect to server. Check your connection.');
    } else if (error.response?.status >= 400) {
      const message = error.response.data?.message || 'Something went wrong';
      toast.error(message);
    }
    return Promise.reject(error);
  }
);
