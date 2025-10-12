"use client";

import { Calendar, Eye } from "lucide-react";
import { useMemo, useState } from "react";

const allEvents = Array.from({ length: 12 }).map((_, i) => {
  const status = i % 5 === 0 ? "cancelled" : i % 3 === 0 ? "completed" : "active";
  return {
    id: `evt_${i + 1}`,
    title: `Event ${i + 1}`,
    date: new Date(Date.now() + i * 86400000).toISOString().slice(0, 10),
    applicants: Math.floor(Math.random() * 50),
    accepted: Math.floor(Math.random() * 20),
    status,
  };
});

const filters = ["all", "active", "completed", "cancelled"] as const;

type Filter = typeof filters[number];

export default function EventsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const events = useMemo(
    () => (filter === "all" ? allEvents : allEvents.filter((e) => e.status === filter)),
    [filter]
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Events</h2>
        <div className="flex items-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`h-9 rounded-md px-3 text-sm border ${
                filter === f ? "bg-primary text-white border-transparent" : "bg-card border-border hover:bg-muted"
              }`}
            >
              {f[0].toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-foreground/70">
            <tr>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-left">Applicants</th>
              <th className="px-4 py-3 text-left">Accepted</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((e) => (
              <tr key={e.id} className="border-t border-border/70">
                <td className="px-4 py-3">{e.title}</td>
                <td className="px-4 py-3 flex items-center gap-2"><Calendar className="h-4 w-4" /> {e.date}</td>
                <td className="px-4 py-3">{e.applicants}</td>
                <td className="px-4 py-3">{e.accepted}</td>
                <td className="px-4 py-3">
                  {e.status === "active" && (
                    <span className="inline-block rounded-full bg-blue-100 text-blue-700 px-2 py-1 text-xs">Active</span>
                  )}
                  {e.status === "completed" && (
                    <span className="inline-block rounded-full bg-green-100 text-green-700 px-2 py-1 text-xs">Completed</span>
                  )}
                  {e.status === "cancelled" && (
                    <span className="inline-block rounded-full bg-red-100 text-red-700 px-2 py-1 text-xs">Cancelled</span>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  <button className="btn-outline h-8 px-2 text-xs inline-flex items-center gap-1"><Eye className="h-3 w-3" /> Details</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
