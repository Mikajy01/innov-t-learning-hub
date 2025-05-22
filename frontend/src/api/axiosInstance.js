import axios from 'axios';

const baseURL =
  process.env.NODE_ENV === "development"
    ? "/api" // MirageJS intercepte les appels vers /api en dev
    : import.meta.env.VITE_API_URL || "https://api.ton-backend.com/api";

const axiosInstance = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Optionnel : interceptor pour ajouter un token automatiquement
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token'); // ou via un context
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Optionnel : gestion des erreurs globales
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error("Non autorisé, redirection vers login...");
      // Rediriger ou gérer la session
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
