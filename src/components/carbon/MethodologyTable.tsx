import { FACTORS } from "@/lib/emissions";
export function MethodologyTable() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-soft">
      <table className="w-full text-sm">
        <thead className="bg-secondary text-left text-xs uppercase tracking-wider text-secondary-foreground">
          <tr>{["Activity", "Unit", "Emission factor", "Source", "Version"].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody>
          {FACTORS.map((f) => (
            <tr key={f.key} className="border-t border-border transition hover:bg-accent/50">
              <td className="px-4 py-3 font-medium">{f.name}</td><td className="px-4 py-3">{f.unit}</td>
              <td className="px-4 py-3 tabular-nums">{f.factor.toFixed(2)} kg CO₂e/{f.unit}</td>
              <td className="px-4 py-3 text-muted-foreground">{f.source}</td>
              <td className="px-4 py-3"><span className="rounded-full bg-warning/15 px-2 py-0.5 text-xs font-medium text-warning-foreground">{f.version}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
