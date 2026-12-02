export default function LoadState({ loading, error }) {
  if (loading) return <p className="p-6 text-sm text-slate-500">Loading...</p>;
  if (error) return <p className="p-6 text-sm text-red-500">Something went wrong. Please try again.</p>;
  return null;
}