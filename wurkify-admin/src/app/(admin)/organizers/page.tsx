"use client";

import { CheckCircle2, MoreHorizontal, ShieldBan, ShieldCheck, User } from "lucide-react";

const data = Array.from({ length: 8 }).map((_, i) => ({
  id: `org_${i + 1}`,
  name: `Organizer ${i + 1}`,
  email: `org${i + 1}@wurkify.com`,
  events: Math.floor(Math.random() * 12),
  status: i % 3 === 0 ? "pending" : "verified",
}));

export default function OrganizersPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Organizers</h2>
        <div className="flex items-center gap-2">
          <input className="h-9 w-48 rounded-md border border-border bg-card px-3 text-sm" placeholder="Search organizers" />
          <button className="btn-outline">Export CSV</button>
        </div>
      </div>
      <div className="overflow-hidden rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-foreground/70">
            <tr>
              <th className="px-4 py-3 text-left">Name</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Events</th>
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
                <td className="px-4 py-3">{row.events}</td>
                <td className="px-4 py-3">
                  {row.status === "verified" ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-green-100 text-green-700 px-2 py-1 text-xs">
                      <ShieldCheck className="h-3 w-3" /> Verified
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-yellow-100 text-yellow-800 px-2 py-1 text-xs">
                      <ShieldBan className="h-3 w-3" /> Pending
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex gap-2">
                    {row.status === "pending" ? (
                      <button className="btn-primary h-8 px-2 text-xs"><CheckCircle2 className="h-3 w-3" /> Verify</button>
                    ) : (
                      <button className="btn-outline h-8 px-2 text-xs"><ShieldBan className="h-3 w-3" /> Suspend</button>
                    )}
                    <button className="inline-flex h-8 items-center justify-center rounded-md border border-border px-2">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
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
