import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Bike, BookOpen, Bus, GitCompare, Leaf, Lightbulb, Recycle, Sprout, SquarePen, Zap } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Carbon Footprint Calculator – Campus Sustainability Analytics" },
    { name: "description", content: "Track, analyze and reduce your weekly carbon footprint. Built for college students and campus eco-clubs." },
    { property: "og:title", content: "Track, Analyze & Reduce Your Carbon Footprint" },
    { property: "og:description", content: "Weekly campus carbon footprint calculator with dashboards and lifestyle scenario comparison." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Home,
});

function HeroIllustration() {
  return (
    <div className="relative">
      <svg viewBox="0 0 420 320" className="w-full" role="img" aria-label="Illustration of a green campus with trees, a bus and solar panels">
        <circle cx="330" cy="70" r="34" fill="var(--chart-4)" opacity="0.55" />
        <path d="M0 250 Q110 200 210 235 T420 225 V320 H0Z" fill="var(--secondary)" />
        <path d="M0 275 Q140 245 260 270 T420 262 V320 H0Z" fill="var(--accent)" />
        <rect x="150" y="120" width="120" height="110" rx="6" fill="var(--card)" stroke="var(--border)" strokeWidth="2" />
        <path d="M140 124 L210 82 L280 124Z" fill="var(--primary)" />
        {[0, 1, 2].map((c) => [0, 1].map((r) => <rect key={`${c}${r}`} x={166 + c * 32} y={142 + r * 32} width="20" height="20" rx="3" fill="var(--secondary)" />))}
        <rect x="198" y="200" width="24" height="30" rx="3" fill="var(--primary)" opacity="0.8" />
        <g transform="translate(160 96) rotate(-31)"><rect width="38" height="14" fill="var(--chart-5)" opacity="0.8" /><rect x="42" width="38" height="14" fill="var(--chart-5)" opacity="0.8" /></g>
        {[[70, 205, 1], [105, 215, 0.8], [330, 210, 1.1], [370, 222, 0.75]].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <rect x="-3" y="0" width="6" height="28" fill="var(--muted-foreground)" opacity="0.6" />
            <circle cy="-10" r="24" fill={i % 2 ? "var(--chart-2)" : "var(--chart-1)"} />
          </g>
        ))}
        <g transform="translate(40 252)">
          <rect width="96" height="34" rx="8" fill="var(--primary)" />
          {[10, 32, 54].map((x) => <rect key={x} x={x} y="7" width="16" height="11" rx="2" fill="var(--secondary)" />)}
          <circle cx="22" cy="36" r="6" fill="var(--foreground)" /><circle cx="74" cy="36" r="6" fill="var(--foreground)" />
        </g>
      </svg>
      <div className="breathe absolute left-0 top-4 rounded-xl border border-border bg-card px-3 py-2 text-xs shadow-soft"><span className="text-muted-foreground">Car 10 km</span><div className="font-semibold">= 1.00 kg CO₂e</div></div>
      <div className="breathe-primary absolute bottom-16 right-0 rounded-xl bg-primary px-4 py-3 text-primary-foreground shadow-lift"><div className="text-[11px] uppercase tracking-wider opacity-80">Weekly footprint</div><div className="font-display text-xl font-semibold">36.90 kg CO₂e</div></div>
    </div>
  );
}

const STEPS = [
  { icon: SquarePen, title: "Enter weekly activities", text: "Add your electricity use, car and public transport distance, and waste. Values are checked as you type." },
  { icon: BarChart3, title: "Analyze carbon emissions", text: "See your total in kg CO₂e with doughnut and bar charts, category shares and your highest-impact activity." },
  { icon: GitCompare, title: "Compare lifestyle scenarios", text: "Build a lower-impact week, see the exact savings and percentage reduction, and save scenarios to compare later." },
];

const TIPS = [
  { icon: Zap, title: "Switch off when you leave", text: "Turning off AC, lights and chargers in empty rooms is the quickest electricity saving on campus." },
  { icon: Bus, title: "Ride the shuttle", text: "Public transport emits less than half as much per km as a car with the demo factors used here." },
  { icon: Bike, title: "Walk or cycle short trips", text: "Trips under 3 km across campus produce zero direct emissions on foot or by bike." },
  { icon: Recycle, title: "Segregate your waste", text: "Separating dry, wet and recyclable waste keeps it out of landfill, where it releases methane." },
];

function Home() {
  return (
    <div className="-mt-8">
      <section className="grid items-center gap-10 py-12 md:py-16 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground"><Sprout className="h-3.5 w-3.5" />Campus Sustainability Analytics</span>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">Track, Analyze &amp; Reduce Your Carbon Footprint</h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">A weekly carbon footprint calculator for college students, sustainability learners and campus eco-clubs. Measure emissions in kg CO₂e, see where they come from, and test greener habits.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/calculator" className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition hover:bg-primary/90">Start Calculating<ArrowRight className="h-4 w-4" /></Link>
            <a href="#how-it-works" className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold transition hover:bg-accent">Learn More</a>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 text-sm">
            {[["4", "activities tracked"], ["kg CO₂e", "standard unit"], ["A vs B", "scenario compare"]].map(([v, l]) => <div key={l}><dt className="font-display text-xl font-semibold">{v}</dt><dd className="text-muted-foreground">{l}</dd></div>)}
          </dl>
        </div>
        <HeroIllustration />
      </section>

      <section id="how-it-works" className="scroll-mt-24 py-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald">How it works</p>
        <h2 className="mt-1 font-display text-3xl font-semibold">Three steps to a lower-carbon week</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {STEPS.map(({ icon: I, title, text }, i) => (
            <div key={title} className="breathe rounded-2xl border border-border bg-card p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift" style={{ animationDelay: `${i * 1.4}s` }}>
              <div className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary"><I className="h-5 w-5" /></span><span className="font-display text-3xl font-semibold text-muted-foreground/40">0{i + 1}</span></div>
              <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12">
        <div className="breathe-primary rounded-3xl bg-primary p-8 text-primary-foreground md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <Leaf className="h-8 w-8 opacity-80" />
              <h2 className="mt-4 font-display text-3xl font-semibold">Why campus habits matter</h2>
              <p className="mt-3 opacity-85">Thousands of students repeating small daily choices add up to a large share of a campus's emissions. Knowing your own number is the first step to changing it.</p>
              <Link to="/methodology" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary-foreground px-5 py-2.5 text-sm font-semibold text-primary transition hover:opacity-90"><BookOpen className="h-4 w-4" />Read the methodology</Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {TIPS.map(({ icon: I, title, text }, i) => (
                <div key={title} className="breathe-soft rounded-2xl bg-primary-foreground/10 p-5" style={{ animationDelay: `${i * 1.1}s` }}>
                  <I className="h-5 w-5" /><h3 className="mt-2 font-semibold">{title}</h3><p className="mt-1 text-sm opacity-85">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 text-center">
        <Lightbulb className="mx-auto h-6 w-6 text-emerald" />
        <h2 className="mt-3 font-display text-2xl font-semibold">Ready to find your number?</h2>
        <p className="mt-2 text-muted-foreground">It takes under a minute. No sign-up needed.</p>
        <Link to="/calculator" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90">Start Calculating<ArrowRight className="h-4 w-4" /></Link>
      </section>
    </div>
  );
}
