import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { DEFAULT_FACTORS, validate, withValues, type ActivityKey } from "@/lib/emissions";
import { setState, useCarbon } from "@/lib/store";
import { notify } from "./NotificationToast";

export function MethodologyTable() {
  const { factors } = useCarbon();
  const [edit, setEdit] = useState<Partial<Record<ActivityKey, string>>>({});
  const changed = Object.keys(DEFAULT_FACTORS).some((k) => factors[k as ActivityKey] !== DEFAULT_FACTORS[k as ActivityKey]);
  const update = (k: ActivityKey, v: string) => {
    setEdit({ ...edit, [k]: v });
    if (v.trim() !== "" && !validate(v)) setState({ factors: { ...factors, [k]: Number(v) } });
  };
  return (
    <div className="space-y-3">
      <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
        <table className="w-full text-sm">
          <thead className="bg-secondary text-left text-xs uppercase tracking-wider text-secondary-foreground">
            <tr>{["Activity", "Unit", "Emission factor (kg CO₂e/unit)", "Source", "Version"].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody>
            {withValues(factors).map((f) => {
              const raw = edit[f.key] ?? String(f.factor);
              const err = validate(raw) ?? (raw.trim() === "" ? "Required" : null);
              const custom = f.factor !== DEFAULT_FACTORS[f.key];
              return (
                <tr key={f.key} className="border-t border-border transition hover:bg-accent/40">
                  <td className="px-4 py-3 font-medium">{f.name}</td><td className="px-4 py-3">{f.unit}</td>
                  <td className="px-4 py-3">
                    <input aria-label={`${f.name} emission factor`} type="number" min={0} step="0.01" value={raw} onChange={(e) => update(f.key, e.target.value)}
                      className={`w-24 rounded-md border bg-background px-2 py-1 tabular-nums outline-none focus:ring-2 focus:ring-ring ${err ? "border-destructive" : "border-input"}`} />
                    {err && <span className="ml-2 text-xs text-destructive">{err}</span>}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{custom ? "Custom value (user-updated)" : f.source}</td>
                  <td className="px-4 py-3"><span className="rounded-full bg-warning/15 px-2 py-0.5 text-xs font-medium text-warning-foreground">{custom ? "custom" : f.version}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>Edit a factor to update every calculation in the app. Changes are saved in this browser.</span>
        <button disabled={!changed} onClick={() => { setState({ factors: DEFAULT_FACTORS }); setEdit({}); notify.info("Demo factors restored"); }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 font-medium text-foreground transition hover:bg-accent disabled:opacity-50">
          <RotateCcw className="h-3.5 w-3.5" />Restore demo factors
        </button>
      </div>
    </div>
  );
}
