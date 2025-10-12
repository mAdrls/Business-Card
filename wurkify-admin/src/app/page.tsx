"use client";

import { Users, Briefcase, Wallet, TrendingUp } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const summary = [
  { label: "Organizers", value: 128, icon: Users },
  { label: "Seekers", value: 842, icon: Briefcase },
  { label: "Active Events", value: 36, icon: Wallet },
  { label: "Payments", value: "$54.2k", icon: TrendingUp },
];

const revenueData = [
  { name: "Jan", revenue: 4200 },
  { name: "Feb", revenue: 6800 },
  { name: "Mar", revenue: 7900 },
  { name: "Apr", revenue: 9100 },
  { name: "May", revenue: 10400 },
  { name: "Jun", revenue: 9900 },
];

export default function Home() {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="card p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-foreground/70">{s.label}</div>
                  <div className="mt-1 text-2xl font-semibold">{s.value}</div>
                </div>
                <div className="h-10 w-10 rounded-md bg-primary/10 text-primary grid place-items-center">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="card p-4 lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-medium text-foreground/70">Revenue (Last 6 months)</h2>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#9ca3af" tickLine={false} axisLine={false} />
                <YAxis stroke="#9ca3af" tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: "transparent" }} />
                <Bar dataKey="revenue" fill="#5A67D8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-4">
          <h2 className="text-sm font-medium text-foreground/70 mb-3">Quick Actions</h2>
          <div className="grid gap-2">
            <button className="btn-primary">Create new event</button>
            <button className="btn-outline">Verify pending organizers</button>
            <button className="btn-outline">Review reported chats</button>
          </div>
        </div>
      </section>
    </div>
  );
}
