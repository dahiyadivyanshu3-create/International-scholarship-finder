import { useState } from "react";

// Sample data: backend aane par ye database se aayega
const initial = [
  { id: 1, type: "Deadlines", title: "Deadline Reminder", text: "Fulbright Foreign Student Program closes soon. Check your documents.", time: "2 hours ago", read: false },
  { id: 2, type: "Updates", title: "New Matching Scholarship", text: "3 new scholarships match your profile.", time: "6 hours ago", read: false },
  { id: 3, type: "Updates", title: "Application Update", text: "Your application for Chevening Scholarships is now shortlisted.", time: "1 day ago", read: false },
  { id: 4, type: "Deadlines", title: "Scholarship Reminder", text: "DAAD Scholarships deadline is approaching.", time: "2 days ago", read: true },
  { id: 5, type: "System", title: "Complete Your Profile", text: "Add your academic details to get better recommendations.", time: "3 days ago", read: true },
];

const icons = { Deadlines: "⏰", Updates: "🔔", System: "⚙️" };
const tabs = ["All", "Deadlines", "Updates", "System"];

export default function Notifications() {
  const [items, setItems] = useState(initial);
  const [tab, setTab] = useState("All");

  const visible = tab === "All" ? items : items.filter((n) => n.type === tab);
  const unread = items.filter((n) => !n.read).length;

  const markRead = (id) =>
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));

  const markAllRead = () =>
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
          <p className="mt-1 text-sm text-slate-500">
            {unread > 0 ? `You have ${unread} unread notifications.` : "You're all caught up."}
          </p>
        </div>
        <button
          onClick={markAllRead}
          disabled={unread === 0}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Mark all as read
        </button>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              tab === t ? "bg-primary text-white" : "bg-white text-slate-600 hover:bg-slate-100"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="mt-4 space-y-3">
        {visible.map((n) => (
          <button
            key={n.id}
            onClick={() => markRead(n.id)}
            className={`flex w-full items-start gap-4 rounded-xl border p-4 text-left shadow-sm ${
              n.read ? "border-slate-200 bg-white" : "border-primary/30 bg-blue-50"
            }`}
          >
            <span className="text-2xl">{icons[n.type]}</span>
            <div className="flex-1">
              <p className="font-semibold text-slate-900">{n.title}</p>
              <p className="mt-0.5 text-sm text-slate-600">{n.text}</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className="text-xs text-slate-400">{n.time}</span>
              {!n.read && <span className="h-2 w-2 rounded-full bg-primary" />}
            </div>
          </button>
        ))}

        {visible.length === 0 && (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            No notifications in this category.
          </p>
        )}
      </div>
    </div>
  );
}