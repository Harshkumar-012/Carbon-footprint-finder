import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Award, Flame, ListChecks, BarChart3 } from "lucide-react";
import { Header } from "@/components/carbon/Header";
import { SummaryCard } from "@/components/carbon/SummaryCard";
import { DoughnutChart, ActivityBarChart } from "@/components/carbon/EmissionChart";
import { CategoryBreakdown } from "@/components/carbon/CategoryBreakdown";
import { breakdown, categories, fmt, total } from "@/lib/emissions";
import { Recommendations } from "@/components/carbon/Recommendations";
import { useCarbon } from "@/lib/store";

export const Route = createFileRoute("/results")({
  head: () => ({ meta: [
    { title: "Results Dashboard — CarbonLens" },
    { name: "description", content: "See your weekly emissions, category breakdown and highest-impact activity." },
    { property: "og:title", content: "Results Dashboard — CarbonLens" },
    { property: "og:description", content: "Weekly emissions breakdown with charts." },
  ] }),
  component: ResultsPage,
});

const back = <Link to="/calculator" className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium transition hover:bg-accent"><ArrowLeft className="h-4 w-4" />Back to calculator</Link>;

function ResultsPage() {
  const { current, calculated, factors } = useCarbon();
  const rows = breakdown(current, factors); const t = total(current, factors);
  const count = rows.filter((r) => r.quantity > 0).length;
  if (!calculated || t === 0) return (
    <>
      <Header eyebrow="Step 2" title="Results Dashboard" description="Your calculated footprint appears here." />
      <div className="flex flex-col items-center rounded-2xl border border-dashed border-border bg-card p-12 text-center">
        <BarChart3 className="h-10 w-10 text-muted-foreground" />
        <h3 className="mt-4 font-display text-lg font-semibold">No results yet</h3>
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">Enter at least one weekly activity and press Calculate Footprint.</p>
        <div className="mt-5">{back}</div>
      </div>
    </>
  );
  const top = [...rows].sort((a, b) => b.emission - a.emission)[0]!;
  return (
    <>
      <Header eyebrow="Step 2 · Weekly results" title="Results Dashboard" description="How your activities contribute to this week's footprint." actions={back} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard highlight label="Total weekly" value={fmt(t)} sub={`≈ ${fmt(t * 52)} / year`} icon={Flame} />
        <SummaryCard label="Highest category" value={top.name} sub={`${fmt(top.emission)} · ${((top.emission / t) * 100).toFixed(0)}%`} icon={Award} />
        <SummaryCard label="Activities entered" value={`${count} of ${rows.length}`} sub="with values above zero" icon={ListChecks} />
        <SummaryCard label="Daily average" value={fmt(t / 7)} sub="per day this week" icon={BarChart3} />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft"><h3 className="mb-2 font-display text-lg font-semibold">Emission contributions</h3><DoughnutChart data={rows} /></div>
        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft"><h3 className="mb-2 font-display text-lg font-semibold">Activity comparison</h3><ActivityBarChart data={rows.map((r) => ({ name: r.name, emission: r.emission }))} keys={[{ key: "emission", label: "Emissions", color: "var(--chart-2)" }]} /></div>
      </div>
      <div className="mt-6 rounded-2xl border border-border bg-card p-5 shadow-soft"><h3 className="mb-4 font-display text-lg font-semibold">Category breakdown</h3><CategoryBreakdown activities={current} factors={factors} />
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {categories(current, factors).map((c) => <div key={c.name} className="rounded-xl bg-muted p-4"><div className="text-xs text-muted-foreground">{c.name}</div><div className="font-display text-lg font-semibold tabular-nums">{fmt(c.emission)}</div><div className="text-xs text-muted-foreground">{t ? ((c.emission / t) * 100).toFixed(1) : 0}% of total</div></div>)}
        </div></div>
      <div className="mt-6"><Recommendations activities={current} /></div>
    </>
  );
}
