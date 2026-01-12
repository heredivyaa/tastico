
//lib/api.ts
import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  withCredentials: true, // if you're using cookies
});

// Optional: interceptors for tokens, errors, etc.
api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    throw err.response?.data || err;
  }
);

export default api;
