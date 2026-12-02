import { Link } from "react-router-dom";
import useAsync from "../hooks/useAsync";
import { getScholarships } from "../api/scholarships";
import { getApplications } from "../api/applications";
import LoadState from "../components/LoadState";
import Flag from "../components/Flag";
import { useSaved } from "../context/SavedContext";
import { daysLeft, getDeadlineStatus, formatDate } from "../utils/deadline";

const user = { name: "Divyanshu" }; // login system banne ke baad ye asli user se aayega

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 17) return "Good Afternoon";
  return "Good Evening";
}

const actions = [
  { to: "/profile", label: "Update Profile" },
  { to: "/search", label: "Search Scholarships" },
  { to: "/applications", label: "Track Applications" },
  { to: "/notifications", label: "View Notifications" },
];

export default function Dashboard() {
  // 1. Saare hooks sabse upar, kisi bhi return se pehle
  const { savedIds } = useSaved();
  const { data: sch, loading, error } = useAsync(getScholarships);
  const { data: apps, loading: aLoading } = useAsync(getApplications);

  // 2. Phir loading aur error
  if (loading || aLoading || error) {
    return <LoadState loading={loading || aLoading} error={error} />;
  }

  const scholarships = sch || [];
  const open = scholarships.filter((s) => daysLeft(s.deadline) >= 0);
  const deadlinesSoon = open.filter((s) => getDeadlineStatus(s.deadline).key === "soon").length;
  const recommended = open.slice(0, 3); // asli recommendation logic baad mein aayega

  const stats = [
    { label: "Open Scholarships", value: open.length },
    { label: "Saved Scholarships", value: savedIds.length },
    { label: "Applied", value: (apps || []).length },
    { label: "Deadlines Soon", value: deadlinesSoon },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">{greeting()}, {user.name}! 👋</h1>
      <p className="mt-1 text-sm text-slate-500">Here's your personalized scholarship overview.</p>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-3xl font-bold text-primary">{s.value}</p>
            <p className="mt-1 text-sm text-slate-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Recommended */}
      <div className="mt-8 flex items-center justify-between">
        <h2 className="font-semibold text-slate-900">Recommended for You</h2>
        <Link to="/search" className="text-sm text-primary">View all →</Link>
      </div>

      {recommended.length === 0 ? (
        <p className="mt-3 rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
          No open scholarships right now.
        </p>
      ) : (
        <div className="mt-3 grid gap-4 md:grid-cols-3">
          {recommended.map((s) => {
            const status = getDeadlineStatus(s.deadline);
            return (
              <div key={s.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <Flag code={s.code} country={s.country} className="h-8 w-12 rounded text-3xl shadow-sm" />
                <h3 className="mt-3 text-sm font-semibold text-slate-900">{s.name}</h3>
                <p className="text-xs text-slate-500">
                  {s.country} · <span className="text-green-600">{s.funding}</span>
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Deadline: {formatDate(s.deadline)} ·{" "}
                  <span className={status.key === "soon" ? "font-medium text-amber-600" : "text-green-600"}>
                    {status.label}
                  </span>
                </p>
                <Link
                  to={`/scholarship/${s.id}`}
                  className="mt-3 block rounded-lg bg-primary py-2 text-center text-xs font-medium text-white"
                >
                  View Details
                </Link>
              </div>
            );
          })}
        </div>
      )}

      {/* Quick actions */}
      <h2 className="mt-8 font-semibold text-slate-900">Quick Actions</h2>
      <div className="mt-3 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {actions.map((a) => (
          <Link
            key={a.to}
            to={a.to}
            className="rounded-xl border border-slate-200 bg-white p-4 text-center text-sm font-medium text-slate-700 shadow-sm hover:border-primary hover:text-primary"
          >
            {a.label}
          </Link>
        ))}
      </div>
    </div>
  );
}