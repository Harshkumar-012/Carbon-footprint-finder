import { createFileRoute } from "@tanstack/react-router";
import { Info, Leaf, Lightbulb } from "lucide-react";
import { Header } from "@/components/carbon/Header";
import { CalculatorForm, useDraft } from "@/components/carbon/CalculatorForm";
import { breakdown, fmt, total } from "@/lib/emissions";
import { useCarbon } from "@/lib/store";

export const Route = createFileRoute("/calculator")({
  head: () => ({ meta: [
    { title: "Calculator — CarbonLens Campus Footprint" },
    { name: "description", content: "Enter weekly electricity, travel and waste to estimate your carbon footprint in kg CO₂e." },
    { property: "og:title", content: "Calculator — CarbonLens Campus Footprint" },
    { property: "og:description", content: "Estimate your weekly carbon footprint in kg CO₂e." },
  ] }),
  component: CalculatorPage,
});

function CalculatorPage() {
  const d = useDraft();
  const { factors } = useCarbon();
  const t = total(d.parsed, factors);
  return (
    <>
      <Header eyebrow="Step 1 · Weekly activities" title="Carbon Footprint Calculator" description="Enter what you used this week. Your estimate updates live as you type." />
      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <CalculatorForm {...d} />
        <aside className="space-y-5">
          <div className="sticky top-6 space-y-5">
            <div className="rounded-2xl bg-primary p-6 text-primary-foreground shadow-lift">
              <p className="text-xs font-semibold uppercase tracking-wider opacity-80">Weekly estimate preview</p>
              <p className="mt-2 font-display text-4xl font-semibold tabular-nums">{t.toFixed(2)}</p>
              <p className="text-sm opacity-80">kg CO₂e / week</p>
              <ul className="mt-5 space-y-2 border-t border-primary-foreground/20 pt-4 text-sm">
                {breakdown(d.parsed, factors).map((r) => <li key={r.key} className="flex justify-between"><span className="opacity-80">{r.name}</span><span className="tabular-nums">{fmt(r.emission)}</span></li>)}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <h3 className="flex items-center gap-2 font-display font-semibold"><Lightbulb className="h-4 w-4 text-emerald" />Did you know?</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2"><Leaf className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald" />Swapping 10 km of car travel for bus saves about 0.6 kg CO₂e (demo factors).</li>
                <li className="flex gap-2"><Leaf className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald" />Unplugging idle chargers and lab equipment trims electricity use.</li>
                <li className="flex gap-2"><Leaf className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald" />Composting food scraps reduces landfill waste.</li>
              </ul>
            </div>
            <p className="flex gap-2 text-xs text-muted-foreground"><Info className="h-3.5 w-3.5 shrink-0" />Sample values are illustrative and saved in your browser.</p>
          </div>
        </aside>
      </div>
    </>
  );
}
