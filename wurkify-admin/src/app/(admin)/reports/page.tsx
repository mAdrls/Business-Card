"use client";

type DataValue = string | number | boolean | null | undefined;
type CsvRow = Record<string, DataValue>;

function toCSV(rows: CsvRow[]) {
  const headers = Array.from(new Set(rows.flatMap((r) => Object.keys(r))));
  const escape = (val: DataValue) => {
    const s = String(val ?? "");
    if (s.includes(",") || s.includes("\n") || s.includes('"')) {
      return '"' + s.replaceAll('"', '""') + '"';
    }
    return s;
  };
  const lines = [headers.join(","), ...rows.map((r) => headers.map((h) => escape(r[h])).join(","))];
  return lines.join("\n");
}

function downloadCSV(filename: string, rows: CsvRow[]) {
  const csv = toCSV(rows);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

const users: CsvRow[] = Array.from({ length: 5 }).map((_, i) => ({ id: i + 1, role: i % 2 ? "seeker" : "organizer", email: `user${i + 1}@wurkify.com` }));
const events: CsvRow[] = Array.from({ length: 6 }).map((_, i) => ({ id: i + 1, title: `Event ${i + 1}`, status: i % 3 ? "active" : "completed" }));
const payments: CsvRow[] = Array.from({ length: 6 }).map((_, i) => ({ id: i + 1, type: i % 2 ? "payout" : "payment", amount: (Math.random() * 1000).toFixed(2) }));

export default function ReportsPage() {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Reports & Analytics</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="card p-4">
          <div className="font-medium mb-2">Users Report</div>
          <p className="text-sm text-foreground/70 mb-3">Export organizers and seekers list.</p>
          <button onClick={() => downloadCSV("users.csv", users)} className="btn-primary">Download CSV</button>
        </div>
        <div className="card p-4">
          <div className="font-medium mb-2">Events Report</div>
          <p className="text-sm text-foreground/70 mb-3">Export all events with status.</p>
          <button onClick={() => downloadCSV("events.csv", events)} className="btn-primary">Download CSV</button>
        </div>
        <div className="card p-4">
          <div className="font-medium mb-2">Payments Report</div>
          <p className="text-sm text-foreground/70 mb-3">Export organizer payments and seeker payouts.</p>
          <button onClick={() => downloadCSV("payments.csv", payments)} className="btn-primary">Download CSV</button>
        </div>
      </div>
    </div>
  );
}
