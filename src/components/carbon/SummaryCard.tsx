import type { LucideIcon } from "lucide-react";
export function SummaryCard({ label, value, sub, icon: Icon, highlight }: { label: string; value: string; sub?: string; icon: LucideIcon; highlight?: boolean }) {
  return (
    <div className={`rounded-2xl border p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift ${highlight ? "border-transparent bg-primary text-primary-foreground" : "border-border bg-card"}`}>
      <div className="flex items-center justify-between">
        <span className={`text-xs font-semibold uppercase tracking-wider ${highlight ? "opacity-80" : "text-muted-foreground"}`}>{label}</span>
        <Icon className={`h-4 w-4 ${highlight ? "" : "text-emerald"}`} />
      </div>
      <div className="mt-3 font-display text-2xl font-semibold tabular-nums">{value}</div>
      {sub && <div className={`mt-1 text-xs ${highlight ? "opacity-80" : "text-muted-foreground"}`}>{sub}</div>}
    </div>
  );
}
