import scholarships from "../data/scholarships";
import details from "../data/scholarshipDetails";
import delay from "./delay";

// Abhi dummy data. Backend aane par har function ki body axios call se badlegi.
export async function getScholarships() {
  await delay();
  return scholarships;
}

export async function getScholarship(id) {
  await delay();
  return scholarships.find((s) => s.id === Number(id)) || null;
}

export async function getScholarshipDetails(id) {
  await delay();
  return details[Number(id)] || null;
}