import { Link } from "react-router-dom";
import Flag from "./Flag";
import { getDeadlineStatus, formatDate } from "../utils/deadline";

const tones = {
  open: "bg-green-100 text-green-700",
  soon: "bg-amber-100 text-amber-700",
  expired: "bg-slate-200 text-slate-600",
};

export default function ScholarshipCard({ s }) {
  const status = getDeadlineStatus(s.deadline);

  return (
    <div
      className={`flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center ${
        status.key === "expired" ? "opacity-60" : ""
      }`}
    >
      <Flag code={s.code} country={s.country} className="h-10 w-14 rounded text-4xl shadow-sm" />

      <div className="flex-1">
        <h3 className="font-semibold text-slate-900">{s.name}</h3>
        <p className="text-sm text-slate-500">
          {s.country} · <span className="text-green-600">{s.funding}</span>
        </p>
        <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-600">
          Deadline: {formatDate(s.deadline)}
          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${tones[status.key]}`}>
            {status.label}
          </span>
        </p>
      </div>

      <Link
        to={`/scholarship/${s.id}`}
        className="rounded-lg border border-primary px-4 py-2 text-center text-sm font-medium text-primary hover:bg-primary hover:text-white"
      >
        View Details
      </Link>
    </div>
  );
}