import { Lightbulb } from "lucide-react";
import { recommend } from "@/lib/recommendations";
import type { Activities } from "@/lib/emissions";
const badge = { high: "bg-destructive/10 text-destructive", medium: "bg-warning/15 text-warning-foreground", low: "bg-secondary text-secondary-foreground" };
export function Recommendations({ activities }: { activities: Activities }) {
  const recs = recommend(activities);
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
      <h3 className="mb-1 flex items-center gap-2 font-display text-lg font-semibold"><Lightbulb className="h-5 w-5 text-emerald" />Sustainability recommendations</h3>
      <p className="mb-4 text-sm text-muted-foreground">Tailored to the activities you entered this week.</p>
      <ul className="grid gap-3 md:grid-cols-2">
        {recs.map((r) => (
          <li key={r.id} className="rounded-xl border border-border p-4 transition hover:border-emerald/40">
            <div className="flex items-start justify-between gap-2"><span className="font-medium">{r.title}</span><span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase ${badge[r.priority]}`}>{r.priority}</span></div>
            <p className="mt-1 text-sm text-muted-foreground">{r.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
