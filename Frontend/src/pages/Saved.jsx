import { Link } from "react-router-dom";
import useAsync from "../hooks/useAsync";
import { getScholarships } from "../api/scholarships";
import LoadState from "../components/LoadState";
import ScholarshipCard from "../components/ScholarshipCard";
import { useSaved } from "../context/SavedContext";

export default function Saved() {
  const { savedIds } = useSaved();
  const { data, loading, error } = useAsync(getScholarships);

  if (loading || error) return <LoadState loading={loading} error={error} />;

  const saved = (data || []).filter((s) => savedIds.includes(s.id));

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Saved Scholarships</h1>
      <p className="mt-1 text-sm text-slate-500">Your saved scholarships for later.</p>

      {saved.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-slate-600">You haven't saved any scholarships yet.</p>
          <Link to="/search" className="mt-3 inline-block text-sm font-medium text-primary">
            Browse scholarships →
          </Link>
        </div>
      ) : (
        <>
          <p className="mt-4 text-sm text-slate-600">{saved.length} saved</p>
          <div className="mt-3 space-y-4">
            {saved.map((s) => (
              <ScholarshipCard key={s.id} s={s} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}