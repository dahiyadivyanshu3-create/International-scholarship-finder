const DAY = 24 * 60 * 60 * 1000;

// Kitne din bache (negative = nikal chuki)
export function daysLeft(deadline) {
  const end = new Date(`${deadline}T00:00:00Z`).getTime();
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((end - today) / DAY);
}

export function getDeadlineStatus(deadline) {
  const d = daysLeft(deadline);
  if (d < 0) return { key: "expired", label: "Expired", days: d };
  if (d <= 30) return { key: "soon", label: d === 0 ? "Closes today" : `${d} days left`, days: d };
  return { key: "open", label: "Open", days: d };
}

export const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", {
    day: "2-digit", month: "short", year: "numeric", timeZone: "UTC",
  });