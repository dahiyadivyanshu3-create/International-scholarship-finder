import http from "./http";

export async function registerUser({ name, email, password }) {
  const { data } = await http.post("/auth/register", { name, email, password });
  return data; // { token, user }
}

export async function loginUser({ email, password }) {
  const { data } = await http.post("/auth/login", { email, password });
  return data; // { token, user }
}

export async function getMe() {
  const { data } = await http.get("/auth/me");
  return data.user;
}

// Backend ka message ho to wahi, server band ho to alag message
export function errorMessage(err) {
  if (err.response?.data?.message) return err.response.data.message;
  if (err.request) return "Cannot reach the server. Please try again.";
  return "Something went wrong. Please try again.";
}