import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api', // Ubah port sesuai backend temanmu (misal 8000 jika Laravel)
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;