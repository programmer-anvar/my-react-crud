// src/app/service/api.jsx
import axios from "axios";

const BASE_URL =
  import.meta.env?.VITE_BACKEND_URL?.trim() || "http://localhost:8000";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 30000,
});

api.interceptors.response.use(
  (res) => res.data,
  (error) => {
    const status = error?.response?.status ?? 0;
    const data = error?.response?.data;
    const message =
      (typeof data === "string" && data) ||
      data?.message ||
      error?.message ||
      "Server error";
    return Promise.reject({ status, message, data });
  }
);

export default api;
