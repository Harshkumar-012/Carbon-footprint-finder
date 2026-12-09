import { Loader2, Save, Trash2, Upload } from "lucide-react";
import { useState } from "react";
import { compare, fmt, total, type Activities, type FactorValues } from "@/lib/emissions";
import { setState } from "@/lib/store";
import { useSavedScenarios } from "@/hooks/use-saved-scenarios";
import { ActivityBarChart } from "./EmissionChart";
import { notify } from "./NotificationToast";

export function SavedScenarios({ current, scenarioB, factors }: { current: Activities; scenarioB: Activities; factors: FactorValues }) {
  const { list, save, remove, ready } = useSavedScenarios();
  const [name, setName] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const tA = total(current, factors);
  const items = list.data ?? [];
  const chosen = items.filter((s) => picked.includes(s.id));

  const onSave = () => {
    if (!name.trim()) { notify.error("Give your scenario a name first."); return; }
    save.mutate({ name: name.trim(), activities: scenarioB }, {
      onSuccess: () => { notify.success(`Saved "${name.trim()}"`); setName(""); },
      onError: () => notify.error("Could not save the scenario. Please try again."),
    });
  };
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
      <h3 className="font-display text-lg font-semibold">Saved scenarios</h3>
      <p className="mb-4 text-sm text-muted-foreground">Save Scenario B to the cloud, then tick saved scenarios to compare them side by side.</p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input value={name} maxLength={80} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && onSave()} placeholder="e.g. Bus to campus + less AC"
          className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring" />
        <button onClick={onSave} disabled={!ready || save.isPending} className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60">
          {save.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}Save Scenario B
        </button>
      </div>

      <div className="mt-5">
        {list.isLoading || !ready ? <p className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading saved scenarios…</p>
          : list.isError ? <p className="text-sm text-destructive">Could not load saved scenarios.</p>
          : items.length === 0 ? <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">No saved scenarios yet.</p>
          : (
            <ul className="divide-y divide-border rounded-xl border border-border">
              {items.map((s) => {
                const t = total(s.activities, factors); const c = compare(tA, t);
                return (
                  <li key={s.id} className="flex flex-wrap items-center gap-3 p-3">
                    <input type="checkbox" aria-label={`Compare ${s.name}`} checked={picked.includes(s.id)} onChange={() => toggle(s.id)} className="h-4 w-4 accent-[var(--primary)]" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-medium">{s.name}</div>
                      <div className="text-xs text-muted-foreground">{new Date(s.savedAt).toLocaleString()} · {s.activities.electricity} kWh · {s.activities.car} km car · {s.activities.publicTransport} km transit · {s.activities.waste} kg waste</div>
                    </div>
                    <div className="text-right text-sm">
                      <div className="font-semibold tabular-nums">{fmt(t)}</div>
                      <div className={`text-xs ${c.reduces ? "text-emerald" : c.diff > 0 ? "text-destructive" : "text-muted-foreground"}`}>{c.diff > 0 ? "+" : ""}{c.pct}% vs current</div>
                    </div>
                    <button aria-label={`Load ${s.name} into Scenario B`} title="Load into Scenario B" onClick={() => { setState({ scenarioB: s.activities }); notify.info(`Loaded "${s.name}" into Scenario B`); }} className="rounded-md p-2 hover:bg-accent"><Upload className="h-4 w-4" /></button>
                    <button aria-label={`Delete ${s.name}`} title="Delete" onClick={() => remove.mutate(s.id, { onSuccess: () => { setPicked((p) => p.filter((x) => x !== s.id)); notify.info("Scenario deleted"); } })} className="rounded-md p-2 text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></button>
                  </li>
                );
              })}
            </ul>
          )}
      </div>

      {chosen.length > 0 && (
        <div className="mt-5">
          <h4 className="mb-2 text-sm font-semibold">Comparing current lifestyle with {chosen.length} saved scenario{chosen.length > 1 ? "s" : ""}</h4>
          <ActivityBarChart data={[{ name: "Current (A)", total: tA }, ...chosen.map((s) => ({ name: s.name, total: total(s.activities, factors) }))]} keys={[{ key: "total", label: "Weekly total", color: "var(--chart-2)" }]} />
        </div>
      )}
    </div>
  );
}
