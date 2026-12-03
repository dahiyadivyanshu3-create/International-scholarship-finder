import http from "./http";

// 404 ya 400 par null do (page "not found" dikhata hai), baaki errors upar jaane do
async function getOrNull(url) {
  try {
    const { data } = await http.get(url);
    return data;
  } catch (err) {
    const status = err.response?.status;
    if (status === 404 || status === 400) return null;
    throw err;
  }
}

export async function getScholarships() {
  const { data } = await http.get("/scholarships");
  return data;
}

export const getScholarship = (id) => getOrNull(`/scholarships/${id}`);

export const getScholarshipDetails = (id) => getOrNull(`/scholarships/${id}/details`);