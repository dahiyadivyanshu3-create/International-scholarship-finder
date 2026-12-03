import axios from "axios";

export const TOKEN_KEY = "token";

// Development mein "/api" Vite proxy se backend tak jata hai.
// Deploy karte waqt VITE_API_URL environment variable se asli URL aayega.
const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 10000,
});

// Har request ke saath token apne aap jodo
http.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) config.headers.Authorization = `Bearer ${token}`;
  } catch {
    /* storage na chale to bhi request jaye */
  }
  return config;
});

// Token expire ya galat ho (401) to AuthContext ko batao, wo user ko logout kar dega.
// Login aur Register ke apne 401 normal errors hain, unpar logout nahi karna.
http.interceptors.response.use(
  (res) => res,
  (err) => {
    const url = err.config?.url || "";
    const isAuthForm = url.startsWith("/auth/login") || url.startsWith("/auth/register");
    if (err.response?.status === 401 && !isAuthForm) {
      window.dispatchEvent(new Event("auth:expired"));
    }
    return Promise.reject(err);
  }
);

export default http;