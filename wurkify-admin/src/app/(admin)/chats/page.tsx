"use client";

import { useState } from "react";
import { Eye } from "lucide-react";

type Message = { from: string; text: string; at: string };

const reports = Array.from({ length: 5 }).map((_, i) => ({
  id: `rep_${i + 1}`,
  participants: [
    `user${i + 1}@wurkify.com`,
    `user${i + 6}@wurkify.com`,
  ],
  reason: i % 2 ? "Harassment" : "Payment dispute",
  messages: [
    { from: "organizer", text: "Hello, can you join at 9am?", at: "09:00" },
    { from: "seeker", text: "I will be there.", at: "09:02" },
    { from: "organizer", text: "Please be on time.", at: "09:05" },
  ] as Message[],
}));

export default function ChatsPage() {
  const [openId, setOpenId] = useState<string | null>(null);
  const selected = reports.find((r) => r.id === openId) || null;

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Reported Chats</h2>
      <div className="overflow-hidden rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-foreground/70">
            <tr>
              <th className="px-4 py-3 text-left">Participants</th>
              <th className="px-4 py-3 text-left">Reason</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr key={r.id} className="border-top border-border/70">
                <td className="px-4 py-3">{r.participants.join(" • ")}</td>
                <td className="px-4 py-3">{r.reason}</td>
                <td className="px-4 py-3 text-right">
                  <button className="btn-outline h-8 px-2 text-xs inline-flex items-center gap-1" onClick={() => setOpenId(r.id)}>
                    <Eye className="h-3 w-3" /> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 z-40 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpenId(null)} />
          <div className="relative z-50 w-[min(640px,94vw)] rounded-xl border border-border bg-card p-4">
            <div className="mb-3 text-sm text-foreground/70">
              {selected.participants.join(" • ")} — {selected.reason}
            </div>
            <div className="space-y-2 max-h-96 overflow-auto">
              {selected.messages.map((m, idx) => (
                <div key={idx} className={`rounded-lg px-3 py-2 text-sm w-fit max-w-[85%] ${m.from === "organizer" ? "bg-primary/10 self-start" : "bg-muted self-end ml-auto"}`}>
                  <div className="text-xs text-foreground/60 mb-1">{m.from} • {m.at}</div>
                  <div>{m.text}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button className="btn-outline" onClick={() => setOpenId(null)}>Close</button>
              <button className="btn-primary">Resolve</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
