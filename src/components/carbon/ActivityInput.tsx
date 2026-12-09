import type { LucideIcon } from "lucide-react";
import { validate } from "@/lib/emissions";

interface Props { id: string; label: string; unit: string; help: string; icon: LucideIcon; value: string; factor: number; emission: number; onChange: (v: string) => void }

export function ActivityInput({ id, label, unit, help, icon: Icon, value, factor, emission, onChange }: Props) {
  const error = validate(value);
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="flex items-center gap-2 text-sm font-medium"><Icon className="h-4 w-4 text-emerald" />{label}</label>
      <div className={`flex items-center overflow-hidden rounded-lg border bg-background transition-colors focus-within:ring-2 focus-within:ring-ring ${error ? "border-destructive" : "border-input"}`}>
        <input id={id} type="number" inputMode="decimal" min={0} step="any" value={value} placeholder="0"
          onChange={(e) => onChange(e.target.value)} onKeyDown={(e) => { if (e.key === "-" || e.key === "e") e.preventDefault(); }}
          aria-invalid={!!error} className="w-full bg-transparent px-3 py-2.5 text-sm outline-none" />
        <span className="border-l border-border bg-muted px-3 py-2.5 text-xs font-medium text-muted-foreground">{unit}/week</span>
      </div>
      {error ? <p className="text-xs text-destructive">{error}</p> : <p className="text-xs text-muted-foreground">{help} · factor {factor} kg CO₂e/{unit}</p>}
      <p className="text-sm">Emission: <span className="font-semibold tabular-nums text-primary">{emission.toFixed(2)} kg CO₂e</span></p>
    </div>
  );
}
