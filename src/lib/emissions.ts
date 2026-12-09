export type ActivityKey = "electricity" | "car" | "publicTransport" | "waste";

export interface Factor {
  key: ActivityKey;
  name: string;
  category: "Electricity" | "Transportation" | "Waste";
  unit: string;
  factor: number;
  source: string;
  version: string;
}

/** Illustrative demo factors (kg CO2e per unit) — not verified universal values. */
export const FACTORS: Factor[] = [
  { key: "electricity", name: "Electricity", category: "Electricity", unit: "kWh", factor: 0.7, source: "Demo factor (illustrative grid average)", version: "demo-v1.0" },
  { key: "car", name: "Car travel", category: "Transportation", unit: "km", factor: 0.1, source: "Demo factor (project requirement)", version: "demo-v1.0" },
  { key: "publicTransport", name: "Public transport", category: "Transportation", unit: "km", factor: 0.04, source: "Demo factor (illustrative bus/rail mix)", version: "demo-v1.0" },
  { key: "waste", name: "Waste", category: "Waste", unit: "kg", factor: 0.5, source: "Demo factor (illustrative landfill mix)", version: "demo-v1.0" },
];

export type Activities = Record<ActivityKey, number>;

export const EMPTY: Activities = { electricity: 0, car: 0, publicTransport: 0, waste: 0 };
export const SAMPLE: Activities = { electricity: 45, car: 10, publicTransport: 60, waste: 4 };

export function emission(quantity: number, factor: number): number {
  if (!Number.isFinite(quantity) || quantity < 0) return 0;
  return Math.round(quantity * factor * 1000) / 1000;
}

export type FactorValues = Record<ActivityKey, number>;
export const DEFAULT_FACTORS: FactorValues = { electricity: 0.7, car: 0.1, publicTransport: 0.04, waste: 0.5 };

export function withValues(values: FactorValues = DEFAULT_FACTORS): Factor[] {
  return FACTORS.map((f) => ({ ...f, factor: values[f.key] ?? f.factor }));
}

export function breakdown(a: Activities, values: FactorValues = DEFAULT_FACTORS) {
  return withValues(values).map((f) => ({ ...f, quantity: a[f.key], emission: emission(a[f.key], f.factor) }));
}

export function total(a: Activities, values: FactorValues = DEFAULT_FACTORS): number {
  return Math.round(breakdown(a, values).reduce((s, r) => s + r.emission, 0) * 1000) / 1000;
}

export type BreakdownRow = ReturnType<typeof breakdown>[number];

/** Category totals: transportation combines car + public transport. */
export function categories(a: Activities, values: FactorValues = DEFAULT_FACTORS) {
  const r = breakdown(a, values);
  const get = (k: ActivityKey) => r.find((x) => x.key === k)!.emission;
  return [
    { name: "Electricity", emission: get("electricity") },
    { name: "Transportation", emission: Math.round((get("car") + get("publicTransport")) * 1000) / 1000 },
    { name: "Waste", emission: get("waste") },
  ];
}

/** Returns an error message, or null when the raw input is a valid non-negative number. */
export function validate(raw: string): string | null {
  if (raw.trim() === "") return null;
  const n = Number(raw);
  if (!Number.isFinite(n)) return "Enter a valid number";
  if (n < 0) return "Value cannot be negative";
  if (n > 100000) return "Value seems too large";
  return null;
}

export function compare(a: number, b: number) {
  const diff = Math.round((b - a) * 1000) / 1000;
  const pct = a === 0 ? 0 : Math.round((diff / a) * 1000) / 10;
  return { diff, pct, reduces: diff < 0 };
}

export const fmt = (n: number) =>
  `${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg CO₂e`;
