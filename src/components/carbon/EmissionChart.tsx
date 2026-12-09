import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
export const CHART_COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)"];
type Row = { name: string; emission: number };
const tip = (v: number) => [`${v.toFixed(2)} kg CO₂e`, "Emissions"] as [string, string];

export function DoughnutChart({ data }: { data: Row[] }) {
  const d = data.filter((r) => r.emission > 0);
  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie data={d} dataKey="emission" nameKey="name" innerRadius={65} outerRadius={100} paddingAngle={2} stroke="var(--card)">
          {d.map((r) => <Cell key={r.name} fill={CHART_COLORS[data.indexOf(r) % 4]} />)}
        </Pie>
        <Tooltip formatter={tip} /><Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function ActivityBarChart({ data, keys }: { data: Record<string, string | number>[]; keys: { key: string; label: string; color: string }[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis dataKey="name" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} />
        <YAxis tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} unit=" kg" />
        <Tooltip formatter={(v: number) => `${v.toFixed(2)} kg CO₂e`} cursor={{ fill: "var(--accent)" }} />
        {keys.length > 1 && <Legend />}
        {keys.map((k) => <Bar key={k.key} dataKey={k.key} name={k.label} fill={k.color} radius={[6, 6, 0, 0]} />)}
      </BarChart>
    </ResponsiveContainer>
  );
}
