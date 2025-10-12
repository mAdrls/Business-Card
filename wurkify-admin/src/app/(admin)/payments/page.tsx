"use client";

import { CreditCard, DollarSign, PiggyBank } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const summary = [
  { label: "Revenue", value: "$54.2k", icon: DollarSign },
  { label: "Payouts", value: "$31.8k", icon: CreditCard },
  { label: "Pending", value: "$2.3k", icon: PiggyBank },
];

const revenue = [
  { name: "Jan", value: 4200 },
  { name: "Feb", value: 6800 },
  { name: "Mar", value: 7900 },
  { name: "Apr", value: 9100 },
  { name: "May", value: 10400 },
  { name: "Jun", value: 9900 },
];

const tx = Array.from({ length: 8 }).map((_, i) => ({
  id: `tx_${i + 1}`,
  type: i % 2 === 0 ? "Organizer Payment" : "Seeker Payout",
  amount: (Math.random() * 1000 + 50).toFixed(2),
  date: new Date(Date.now() - i * 86400000).toISOString().slice(0, 10),
}));

export default function PaymentsPage() {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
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
            <h2 className="text-sm font-medium text-foreground/70">Revenue Trend</h2>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenue} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#9ca3af" tickLine={false} axisLine={false} />
                <YAxis stroke="#9ca3af" tickLine={false} axisLine={false} />
                <Tooltip cursor={{ stroke: "#5A67D8" }} />
                <Line type="monotone" dataKey="value" stroke="#5A67D8" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-4">
          <h2 className="text-sm font-medium text-foreground/70 mb-3">Transactions</h2>
          <div className="max-h-64 overflow-auto">
            <table className="w-full text-sm">
              <tbody>
                {tx.map((t) => (
                  <tr key={t.id} className="border-t border-border/70">
                    <td className="px-3 py-2">{t.type}</td>
                    <td className="px-3 py-2 text-right">${t.amount}</td>
                    <td className="px-3 py-2 text-right text-foreground/60">{t.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
