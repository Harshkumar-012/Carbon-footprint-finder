import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Bus, Calculator, Car, Database, Footprints, Scale, Sigma, Trash2, Zap } from "lucide-react";
import { Header } from "@/components/carbon/Header";
import { MethodologyTable } from "@/components/carbon/MethodologyTable";

export const Route = createFileRoute("/methodology")({
  head: () => ({ meta: [
    { title: "Methodology & Emission Factors — CarbonLens" },
    { name: "description", content: "How emissions are calculated, the demo emission factors used, and what CO₂e means." },
    { property: "og:title", content: "Methodology — CarbonLens" },
    { property: "og:description", content: "Formula, emission factors and CO₂e explained." },
  ] }),
  component: () => (
    <>
      <Header eyebrow="Transparency" title="Methodology" description="Every number in this app comes from one simple, auditable formula." />
      <div className="mb-5 rounded-2xl border border-border bg-card p-6 shadow-soft">
        <Footprints className="h-5 w-5 text-emerald" />
        <h3 className="mt-3 font-display text-lg font-semibold">What is a carbon footprint?</h3>
        <p className="mt-2 text-sm text-muted-foreground">A carbon footprint is the total amount of greenhouse gases released, directly or indirectly, by a person's activities over a period of time. This tool estimates a student's weekly footprint from four everyday activities: electricity, car travel, public transport and waste.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <Calculator className="h-5 w-5 text-emerald" />
          <h3 className="mt-3 font-display text-lg font-semibold">Calculation formula</h3>
          <div className="mt-3 rounded-lg bg-muted p-4 font-mono text-sm">Emissions = Activity Amount × Emission Factor</div>
          <div className="mt-2 rounded-lg bg-muted p-4 font-mono text-sm"><Sigma className="mr-1 inline h-4 w-4" />Total = Sum of all activity emissions</div>
        </div>
        <div className="rounded-2xl bg-primary p-6 text-primary-foreground shadow-lift">
          <p className="text-xs font-semibold uppercase tracking-wider opacity-80">Worked example</p>
          <p className="mt-3 font-display text-2xl font-semibold">10 km × 0.10 kg CO₂e/km = 1.00 kg CO₂e</p>
          <p className="mt-2 text-sm opacity-85">Driving 10 km by car in a week adds exactly 1 kg CO₂e to your total using the demo car factor.</p>
        </div>
      </div>
      <h2 className="mt-10 mb-4 font-display text-xl font-semibold">Emission factors</h2>
      <div className="mb-4 flex gap-3 rounded-xl border border-warning/40 bg-warning/10 p-4 text-sm">
        <AlertTriangle className="h-5 w-5 shrink-0 text-warning" />
        <p><strong>Demo factors.</strong> These are illustrative frontend values for an educational demonstration, not verified universal emission factors. Real factors vary by country, grid mix, vehicle and waste treatment. The car factor (0.10) is used for the required project demonstration.</p>
      </div>
      <MethodologyTable />
      <h2 className="mt-10 mb-4 font-display text-xl font-semibold">Activity categories</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Zap, t: "Electricity", d: "Weekly kWh used by lighting, fans, AC, laptops and appliances. Emissions come from power-plant fuel burned to generate it." },
          { icon: Car, t: "Car travel", d: "Distance driven by private car or rideshare. Emissions come from burning petrol or diesel." },
          { icon: Bus, t: "Public transport", d: "Bus, shuttle, metro or train distance. Shared vehicles spread emissions across many passengers." },
          { icon: Trash2, t: "Waste", d: "Non-recycled solid waste sent to landfill, where decomposition releases methane." },
        ].map(({ icon: I, t, d }) => <div key={t} className="rounded-2xl border border-border bg-card p-5 shadow-soft"><I className="h-5 w-5 text-emerald" /><h3 className="mt-2 font-semibold">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></div>)}
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <Scale className="h-5 w-5 text-emerald" />
          <h3 className="mt-3 font-display text-lg font-semibold">What is CO₂e?</h3>
          <p className="mt-2 text-sm text-muted-foreground">Carbon dioxide equivalent (CO₂e) expresses the warming impact of different greenhouse gases — such as methane and nitrous oxide — as the amount of CO₂ that would cause the same warming. It lets us add very different activities into one comparable number.</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <Sigma className="h-5 w-5 text-emerald" />
          <h3 className="mt-3 font-display text-lg font-semibold">Why emission factors matter</h3>
          <p className="mt-2 text-sm text-muted-foreground">An emission factor converts an everyday quantity (kWh, km, kg) into CO₂e. The accuracy of any footprint depends on choosing factors that match your local context, so factors should be sourced, versioned and reviewed regularly.</p>
        </div>
      </div>
      <div className="mt-5 rounded-2xl border border-border bg-card p-6 shadow-soft">
        <Database className="h-5 w-5 text-emerald" />
        <h3 className="mt-3 font-display text-lg font-semibold">Dataset and methodology</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>Inputs are weekly self-reported quantities entered by the student; negative and non-numeric values are rejected.</li>
          <li>Each activity is multiplied by its factor in the table above; totals are the sum of all four and rounded to two decimals for display.</li>
          <li>Transportation in the dashboard combines car travel and public transport.</li>
          <li>Factors are versioned (demo-v1.0) and can be edited above, so verified regional values can replace them later.</li>
          <li>Saved scenarios are stored in the app's cloud database, tied privately to your browser.</li>
        </ul>
      </div>
    </>
  ),
});
