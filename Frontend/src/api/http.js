import axios from "axios";

// Development mein "/api" Vite proxy se backend tak jata hai.
// Deploy karte waqt VITE_API_URL environment variable se asli URL aayega.
const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 10000,
});

export default http;