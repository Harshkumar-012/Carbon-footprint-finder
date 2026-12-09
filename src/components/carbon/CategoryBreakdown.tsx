import { breakdown, fmt, total, type Activities, type FactorValues } from "@/lib/emissions";
import { CHART_COLORS } from "./EmissionChart";
export function CategoryBreakdown({ activities, factors }: { activities: Activities; factors: FactorValues }) {
  const rows = breakdown(activities, factors); const t = total(activities, factors);
  return (
    <div className="space-y-4">
      {rows.map((r, i) => {
        const pct = t ? (r.emission / t) * 100 : 0;
        return (
          <div key={r.key}>
            <div className="mb-1 flex justify-between text-sm"><span className="font-medium">{r.name} <span className="text-muted-foreground">· {r.quantity} {r.unit} × {r.factor}</span></span><span className="tabular-nums">{fmt(r.emission)}</span></div>
            <div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: CHART_COLORS[i] }} /></div>
            <div className="mt-0.5 text-right text-xs text-muted-foreground">{pct.toFixed(1)}%</div>
          </div>
        );
      })}
    </div>
  );
}
