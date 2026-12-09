import { ArrowDownRight, ArrowUpRight, Copy, Minus, RotateCcw } from "lucide-react";
import { notify } from "./NotificationToast";
import { withValues, breakdown, compare, emission, fmt, total, validate, type Activities, type FactorValues, type ActivityKey } from "@/lib/emissions";
import { ECO_TARGET, setState } from "@/lib/store";
import { ActivityBarChart } from "./EmissionChart";
import { useEffect, useState } from "react";

export function ScenarioComparison({ current, scenarioB, factors }: { current: Activities; scenarioB: Activities; factors: FactorValues }) {
  const [draft, setDraft] = useState<Record<ActivityKey, string>>(() => Object.fromEntries(Object.entries(scenarioB).map(([k, v]) => [k, String(v)])) as Record<ActivityKey, string>);
  useEffect(() => setDraft(Object.fromEntries(Object.entries(scenarioB).map(([k, v]) => [k, String(v)])) as Record<ActivityKey, string>), [scenarioB]);
  const update = (k: ActivityKey, v: string) => {
    const next = { ...draft, [k]: v }; setDraft(next);
    if (!validate(v)) setState({ scenarioB: { ...scenarioB, [k]: Number(v) || 0 } });
  };
  const tA = total(current, factors), tB = total(scenarioB, factors);
  const { diff, pct, reduces } = compare(tA, tB);
  const same = diff === 0;
  const chart = breakdown(current, factors).map((r, i) => ({ name: r.name, "Scenario A": r.emission, "Scenario B": breakdown(scenarioB, factors)[i]!.emission }));

  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Scenario A</p>
          <h3 className="font-display text-xl font-semibold">Current lifestyle</h3>
          <ul className="mt-4 divide-y divide-border text-sm">
            {breakdown(current, factors).map((r) => <li key={r.key} className="flex justify-between py-2.5"><span>{r.name}: <strong>{r.quantity} {r.unit}</strong></span><span className="tabular-nums text-muted-foreground">{fmt(r.emission)}</span></li>)}
          </ul>
          <div className="mt-4 rounded-xl bg-muted p-4"><div className="text-xs text-muted-foreground">Weekly total</div><div className="font-display text-2xl font-semibold tabular-nums">{fmt(tA)}</div></div>
        </div>
        <div className="rounded-2xl border-2 border-emerald/40 bg-card p-5 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald">Scenario B · editable</p>
          <h3 className="font-display text-xl font-semibold">Lower-impact lifestyle</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            <button onClick={() => { setState({ scenarioB: { ...current } }); notify.info("Copied Scenario A into Scenario B"); }} className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium transition hover:bg-accent"><Copy className="h-3.5 w-3.5" />Copy A into B</button>
            <button onClick={() => { setState({ scenarioB: ECO_TARGET }); notify.info("Scenario B reset to eco target"); }} className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium transition hover:bg-accent"><RotateCcw className="h-3.5 w-3.5" />Reset B</button>
          </div>
          <div className="mt-4 space-y-3">
            {withValues(factors).map((f) => {
              const err = validate(draft[f.key]);
              return (
                <div key={f.key} className="flex items-center gap-3 text-sm">
                  <label htmlFor={`b-${f.key}`} className="w-32 shrink-0">{f.name}</label>
                  <div className="flex-1">
                    <div className={`flex items-center rounded-lg border bg-background ${err ? "border-destructive" : "border-input"}`}>
                      <input id={`b-${f.key}`} type="number" min={0} step="any" value={draft[f.key]} onChange={(e) => update(f.key, e.target.value)} className="w-full bg-transparent px-3 py-2 outline-none" />
                      <span className="px-3 text-xs text-muted-foreground">{f.unit}</span>
                    </div>
                    {err && <p className="text-xs text-destructive">{err}</p>}
                  </div>
                  <span className="w-28 text-right tabular-nums text-muted-foreground">{emission(scenarioB[f.key], f.factor).toFixed(2)} kg</span>
                </div>
              );
            })}
          </div>
          <div className="mt-4 rounded-xl bg-secondary p-4"><div className="text-xs text-muted-foreground">Weekly total</div><div className="font-display text-2xl font-semibold tabular-nums">{fmt(tB)}</div></div>
        </div>
      </div>

      <div className={`flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center ${same ? "bg-muted" : reduces ? "bg-primary text-primary-foreground" : "bg-destructive/10 text-destructive"}`}>
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background/20">
          {same ? <Minus /> : reduces ? <ArrowDownRight /> : <ArrowUpRight />}
        </div>
        <div className="flex-1">
          <div className="font-display text-lg font-semibold">{same ? "No change between scenarios" : reduces ? "Scenario B reduces your emissions" : "Scenario B increases your emissions"}</div>
          <div className="text-sm opacity-90">Difference: {diff > 0 ? "+" : ""}{fmt(diff)} per week · {pct > 0 ? "+" : ""}{pct}%{tA === 0 && " (no baseline)"}</div>
        </div>
        <div className="text-sm opacity-90">≈ {fmt(Math.abs(diff) * 52)} / year</div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
        <h3 className="mb-4 font-display text-lg font-semibold">Visual comparison</h3>
        <ActivityBarChart data={chart} keys={[{ key: "Scenario A", label: "Scenario A", color: "var(--chart-3)" }, { key: "Scenario B", label: "Scenario B", color: "var(--chart-2)" }]} />
      </div>
    </div>
  );
}
