"use client";

import { Check, UserMinus, UserPlus, User } from "lucide-react";

const data = Array.from({ length: 10 }).map((_, i) => ({
  id: `seeker_${i + 1}`,
  name: `Seeker ${i + 1}`,
  email: `seeker${i + 1}@wurkify.com`,
  joined: Math.floor(Math.random() * 8),
  status: i % 4 === 0 ? "pending" : i % 5 === 0 ? "disabled" : "active",
}));

export default function SeekersPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Seekers</h2>
        <div className="flex items-center gap-2">
          <input className="h-9 w-48 rounded-md border border-border bg-card px-3 text-sm" placeholder="Search seekers" />
          <button className="btn-outline">Export CSV</button>
        </div>
      </div>
      <div className="overflow-hidden rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-foreground/70">
            <tr>
              <th className="px-4 py-3 text-left">Name</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Joined Events</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.id} className="border-t border-border/70">
                <td className="px-4 py-3 flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-primary/10 text-primary grid place-items-center">
                    <User className="h-4 w-4" />
                  </div>
                  {row.name}
                </td>
                <td className="px-4 py-3">{row.email}</td>
                <td className="px-4 py-3">{row.joined}</td>
                <td className="px-4 py-3">
                  {row.status === "active" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-green-100 text-green-700 px-2 py-1 text-xs">Active</span>
                  )}
                  {row.status === "pending" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-yellow-100 text-yellow-800 px-2 py-1 text-xs">Pending</span>
                  )}
                  {row.status === "disabled" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-red-100 text-red-700 px-2 py-1 text-xs">Deactivated</span>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex gap-2">
                    {row.status === "pending" && (
                      <button className="btn-primary h-8 px-2 text-xs"><Check className="h-3 w-3" /> Approve</button>
                    )}
                    {row.status === "active" && (
                      <button className="btn-outline h-8 px-2 text-xs"><UserMinus className="h-3 w-3" /> Deactivate</button>
                    )}
                    {row.status === "disabled" && (
                      <button className="btn-primary h-8 px-2 text-xs"><UserPlus className="h-3 w-3" /> Activate</button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
