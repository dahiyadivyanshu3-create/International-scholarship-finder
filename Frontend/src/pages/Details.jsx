import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import useAsync from "../hooks/useAsync";
import { getScholarship, getScholarshipDetails } from "../api/scholarships";
import LoadState from "../components/LoadState";
import Flag from "../components/Flag";
import { useSaved } from "../context/SavedContext";
import { getDeadlineStatus, formatDate } from "../utils/deadline";

const tabs = ["Overview", "Eligibility", "Benefits", "How to Apply", "FAQs"];

function BulletList({ items }) {
  return (
    <ul className="mt-3 space-y-2 text-sm text-slate-700">
      {items.map((i) => (
        <li key={i} className="flex gap-2">
          <span className="text-green-600">✓</span>
          {i}
        </li>
      ))}
    </ul>
  );
}

export default function Details() {
  // 1. Saare hooks sabse upar, kisi bhi return se pehle
  const { id } = useParams();
  const [tab, setTab] = useState("Overview");
  const { isSaved, toggleSaved } = useSaved();
  const { data: s, loading, error } = useAsync(() => getScholarship(id), [id]);
  const { data: d, loading: dLoading } = useAsync(() => getScholarshipDetails(id), [id]);

  // 2. Phir loading, error aur not found
  if (loading || dLoading || error) {
    return <LoadState loading={loading || dLoading} error={error} />;
  }
  if (!s) return <p className="p-6">Scholarship not found.</p>;

  const status = getDeadlineStatus(s.deadline);

  const renderTab = () => {
    if (!d) return <p className="mt-3 text-sm text-slate-500">Details will be added soon.</p>;

    switch (tab) {
      case "Overview":
        return (
          <>
            <h2 className="font-semibold text-slate-900">About the Scholarship</h2>
            <p className="mt-2 text-sm text-slate-700">{d.about}</p>
            <h3 className="mt-5 font-semibold text-slate-900">Benefits</h3>
            <BulletList items={d.benefits} />
          </>
        );
      case "Eligibility":
        return (
          <>
            <h2 className="font-semibold text-slate-900">Who can apply?</h2>
            <BulletList items={d.eligibility} />
          </>
        );
      case "Benefits":
        return (
          <>
            <h2 className="font-semibold text-slate-900">What you get</h2>
            <BulletList items={d.benefits} />
          </>
        );
      case "How to Apply":
        return (
          <>
            <h2 className="font-semibold text-slate-900">Application steps</h2>
            <ol className="mt-3 space-y-2 text-sm text-slate-700">
              {d.howToApply.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-white">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </>
        );
      case "FAQs":
        return (
          <div className="space-y-4">
            {d.faqs.map((f) => (
              <div key={f.q}>
                <p className="font-medium text-slate-900">{f.q}</p>
                <p className="mt-1 text-sm text-slate-600">{f.a}</p>
              </div>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-surface p-4 sm:p-6">
      <Link to="/search" className="text-sm text-primary">← Back to search</Link>

      {/* Header */}
      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-4">
          <Flag code={s.code} country={s.country} className="h-10 w-14 rounded text-4xl shadow-sm" />
          <div>
            <h1 className="text-xl font-bold text-slate-900">{s.name}</h1>
            <p className="text-sm text-slate-500">
              {s.country} · <span className="text-green-600">{s.funding}</span> · {s.levels.join(", ")}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {/* Tabs + content */}
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm lg:col-span-2">
          <div className="flex gap-1 overflow-x-auto border-b border-slate-200 px-3">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`whitespace-nowrap border-b-2 px-3 py-3 text-sm font-medium ${
                  tab === t ? "border-primary text-primary" : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="p-5">{renderTab()}</div>
        </div>

        {/* Quick info */}
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <button
            disabled={status.key === "expired"}
            className="w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status.key === "expired" ? "Deadline Passed" : "Apply Now"}
          </button>
          <button
            onClick={() => toggleSaved(s.id)}
            className="mt-3 w-full rounded-lg border border-slate-300 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            {isSaved(s.id) ? "Saved ✓" : "Save to Wishlist"}
          </button>

          <h3 className="mt-5 font-semibold text-slate-900">Quick Info</h3>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-slate-500">Country</dt><dd>{s.country}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Degree Level</dt><dd>{s.levels.join(", ")}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Funding</dt><dd>{s.funding}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Deadline</dt><dd>{formatDate(s.deadline)}</dd></div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Status</dt>
              <dd className={status.key === "expired" ? "text-slate-500" : status.key === "soon" ? "font-medium text-amber-600" : "text-green-600"}>
                {status.label}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}