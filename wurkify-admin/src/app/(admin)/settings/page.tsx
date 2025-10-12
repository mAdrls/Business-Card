"use client";

import { useState } from "react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { Shield, Trash2 } from "lucide-react";

const initialAdmins = [
  { id: "a1", email: "admin@wurkify.com", role: "owner" },
  { id: "a2", email: "mod@wurkify.com", role: "moderator" },
];

export default function SettingsPage() {
  const [admins, setAdmins] = useState(initialAdmins);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("moderator");

  const addAdmin = () => {
    if (!email) return;
    setAdmins((prev) => [...prev, { id: Math.random().toString(36).slice(2), email, role }]);
    setEmail("");
  };

  const removeAdmin = (id: string) => setAdmins((prev) => prev.filter((a) => a.id !== id));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Admin Settings</h2>
        <ThemeToggle />
      </div>

      <section className="card p-4">
        <div className="mb-3 font-medium">Manage Admins</div>
        <div className="flex flex-col sm:flex-row gap-2 mb-3">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@example.com"
            className="h-9 w-full sm:w-80 rounded-md border border-border bg-card px-3 text-sm"
          />
          <select value={role} onChange={(e) => setRole(e.target.value)} className="h-9 rounded-md border border-border bg-card px-3 text-sm">
            <option value="moderator">Moderator</option>
            <option value="owner">Owner</option>
          </select>
          <button className="btn-primary" onClick={addAdmin}>Add Admin</button>
        </div>

        <div className="overflow-hidden rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-foreground/70">
              <tr>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">Role</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {admins.map((a) => (
                <tr key={a.id} className="border-t border-border/70">
                  <td className="px-4 py-3">{a.email}</td>
                  <td className="px-4 py-3 inline-flex items-center gap-2"><Shield className="h-4 w-4" /> {a.role}</td>
                  <td className="px-4 py-3 text-right">
                    <button className="btn-outline h-8 px-2 text-xs inline-flex items-center gap-1" onClick={() => removeAdmin(a.id)}>
                      <Trash2 className="h-3 w-3" /> Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
