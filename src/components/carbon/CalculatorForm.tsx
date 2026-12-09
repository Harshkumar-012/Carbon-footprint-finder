import { Bus, Car, Loader2, RotateCcw, Sparkles, Trash2, Zap } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SAMPLE, emission, validate, type Activities, type ActivityKey } from "@/lib/emissions";
import { resetAll, setState, useCarbon } from "@/lib/store";
import { notify } from "./NotificationToast";
import { ActivityInput } from "./ActivityInput";

const toStr = (a: Activities) => Object.fromEntries(Object.entries(a).map(([k, v]) => [k, v ? String(v) : ""])) as Record<ActivityKey, string>;

export function useDraft() {
  const { current } = useCarbon();
  const [draft, setDraft] = useState(toStr(current));
  useEffect(() => setDraft(toStr(current)), [current]);
  const parsed = Object.fromEntries(Object.entries(draft).map(([k, v]) => [k, validate(v) ? 0 : Number(v) || 0])) as Activities;
  return { draft, setDraft, parsed };
}

export function CalculatorForm({ draft, setDraft, parsed }: ReturnType<typeof useDraft>) {
  const navigate = useNavigate();
  const { factors } = useCarbon();
  const f = (k: ActivityKey) => factors[k];
  const [loading, setLoading] = useState(false);
  const set = (k: ActivityKey) => (v: string) => setDraft({ ...draft, [k]: v });
  const hasError = Object.values(draft).some((v) => validate(v));

  const calculate = () => {
    if (hasError) { notify.error("Please fix the highlighted fields before calculating."); return; }
    setLoading(true);
    setTimeout(() => {
      setState({ current: parsed, calculated: true });
      setLoading(false);
      notify.success("Footprint calculated successfully");
      navigate({ to: "/results" });
    }, 500);
  };

  const Section = ({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) => (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-soft">
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <p className="mb-4 text-sm text-muted-foreground">{desc}</p>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </section>
  );

  return (
    <div className="space-y-5">
      {Section({ title: "Electricity", desc: "Power used in your room, lab or home this week.", children:
        <ActivityInput id="electricity" label="Electricity consumption" unit="kWh" icon={Zap} help="Check your meter or bill" factor={f("electricity")} emission={emission(parsed.electricity, f("electricity"))} value={draft.electricity} onChange={set("electricity")} /> })}
      {Section({ title: "Transportation", desc: "Distance travelled for commuting and trips.", children: <>
        <ActivityInput id="car" label="Car travel" unit="km" icon={Car} help="Distance driven or ridden by car" factor={f("car")} emission={emission(parsed.car, f("car"))} value={draft.car} onChange={set("car")} />
        <ActivityInput id="publicTransport" label="Public transport" unit="km" icon={Bus} help="Bus, metro or train distance" factor={f("publicTransport")} emission={emission(parsed.publicTransport, f("publicTransport"))} value={draft.publicTransport} onChange={set("publicTransport")} />
      </> })}
      {Section({ title: "Waste generation", desc: "Total household or hostel waste you discarded.", children:
        <ActivityInput id="waste" label="Waste generated" unit="kg" icon={Trash2} help="Estimate bags × average weight" factor={f("waste")} emission={emission(parsed.waste, f("waste"))} value={draft.waste} onChange={set("waste")} /> })}
      <div className="flex flex-wrap gap-3">
        <button onClick={calculate} disabled={loading} className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition hover:bg-primary/90 disabled:opacity-60">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}Calculate Footprint
        </button>
        <button onClick={() => { resetAll(); notify.info("All inputs cleared"); }} className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium transition hover:bg-accent">
          <RotateCcw className="h-4 w-4" />Reset
        </button>
        <button onClick={() => { setState({ current: SAMPLE }); notify.info("Illustrative sample data loaded"); }} className="rounded-lg px-4 py-2.5 text-sm font-medium text-emerald transition hover:bg-accent">
          Sample Data
        </button>
      </div>
    </div>
  );
}
