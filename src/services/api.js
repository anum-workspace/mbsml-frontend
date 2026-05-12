import axios from "axios";

const api = axios.create({
  // baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  baseURL: "https://mbsml-api.vercel.app/api",
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const data = error.response?.data;
    const validationMessage = data?.errors?.map((item) => item.msg).join(", ");
    const message = data?.message || data?.error || validationMessage || error.message;
    return Promise.reject(new Error(message));
  },
);

export default api;
