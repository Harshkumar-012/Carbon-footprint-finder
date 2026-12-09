# Carbon Footprint Calculator – Campus Sustainability Analytics

Weekly carbon footprint calculator for college students and campus eco-clubs.

## Features
- Home landing page, light/dark theme toggle
- Calculator (electricity, car, public transport, waste) with live validation and per-activity emissions
- Results dashboard: total, highest category, activity count, doughnut + bar charts, category % breakdown, recommendations
- Scenario comparison: A (current) vs B (editable), copy A→B, reset B, % reduction, chart
- Saved scenarios stored in a cloud database; tick several to compare
- Methodology page with editable, versioned demo emission factors

Formula: `Emission = Activity Amount × Emission Factor` (e.g. 10 km × 0.10 = 1.00 kg CO₂e).

## Tech stack
React 19 + TypeScript, TanStack Start/Router, Tailwind CSS v4, Recharts, Lucide icons, Lovable Cloud (Postgres) via server functions.

## Setup
```bash
bun install        # or: npm install
bun run dev        # http://localhost:8080
bunx vitest run    # calculation & routing tests
```
`.env` must contain the backend URL and publishable key (already provided in the project).

## Structure
- `src/routes/` – pages: `index` (home), `calculator`, `results`, `compare`, `methodology`
- `src/components/carbon/` – Navbar, Footer, ThemeToggle, CalculatorForm, ActivityInput, SummaryCard, EmissionChart, CategoryBreakdown, ScenarioComparison, SavedScenarios, Recommendations, MethodologyTable, NotificationToast
- `src/lib/emissions.ts` – factors and calculation logic
- `src/lib/recommendations.ts` – dynamic tips
- `src/lib/scenarios.functions.ts` – backend API for saved scenarios (list/save/delete)
- `drizzle/migrations/` – database schema
