import axios from 'axios';

// Buat instance axios dengan base URL dari environment variable
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  // baseURL: 'http://localhost:3000/api', // Ganti dengan URL API Anda
  headers: {
    'Content-Type': 'application/json',
    // Tambahkan headers lain jika diperlukan
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Handle error response dari server
      return Promise.reject({
        message: error.response.data?.message || 'Terjadi kesalahan pada server',
        status: error.response.status,
      });
    } else if (error.request) {
      // Handle error ketika tidak ada response dari server
      return Promise.reject({
        message: 'Tidak ada respon dari server',
      });
    } else {
      // Handle error lainnya
      return Promise.reject({
        message: error.message,
      });
    }
  }
);

export default api;