import applications from "../data/applications";
import scholarships from "../data/scholarships";
import delay from "./delay";

// Ye join backend ka kaam hoga (SQL JOIN). Frontend ko bas ready data milega.
export async function getApplications() {
  await delay();
  return applications
    .map((a) => ({ ...a, scholarship: scholarships.find((s) => s.id === a.scholarshipId) }))
    .filter((a) => a.scholarship);
}