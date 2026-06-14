import axios from 'axios';

const API_BASE_URL = 'http://localhost/smartparking_report_remed/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Kita hapus window.location.href dari sini agar tidak terjadi infinite loop
    console.warn('API Response Error:', error.response?.status, error.response?.data);
    return Promise.reject(error);
  }
);

export default api;
