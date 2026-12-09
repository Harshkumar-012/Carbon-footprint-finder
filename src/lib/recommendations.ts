import type { Activities } from "./emissions";

export interface Recommendation { id: string; title: string; detail: string; priority: "high" | "medium" | "low" }

/** Dynamic tips based on the user's weekly activity amounts. */
export function recommend(a: Activities): Recommendation[] {
  const out: Recommendation[] = [];
  if (a.electricity > 30) out.push({ id: "elec-high", priority: "high", title: "Reduce unnecessary electricity use", detail: `You used ${a.electricity} kWh this week. Switch off AC, heaters and chargers in empty rooms and enable power-saving modes.` });
  else if (a.electricity > 0) out.push({ id: "elec", priority: "low", title: "Keep up efficient energy habits", detail: "Use natural daylight in study spaces and unplug idle devices." });
  if (a.car > 20) out.push({ id: "car-high", priority: "high", title: "Prefer public transportation", detail: `Moving ${a.car} km from car to bus saves about ${(a.car * 0.06).toFixed(2)} kg CO₂e per week (demo factors).` });
  if (a.car > 0) out.push({ id: "carpool", priority: "medium", title: "Use carpooling", detail: "Sharing rides with classmates splits each trip's emissions between passengers." });
  if (a.car === 0 && a.publicTransport > 0) out.push({ id: "transit", priority: "low", title: "Great low-carbon commute", detail: "Walking or cycling short campus trips cuts emissions even further." });
  if (a.waste > 3) out.push({ id: "waste-high", priority: "high", title: "Recycle and segregate waste", detail: `You generated ${a.waste} kg of waste. Separating dry, wet and recyclable waste diverts it from landfill.` });
  if (a.waste > 0) out.push({ id: "plastic", priority: "medium", title: "Reduce single-use plastic", detail: "Carry a reusable bottle, cup and bag to the canteen." });
  out.push({ id: "campus", priority: "low", title: "Adopt sustainable campus habits", detail: "Join the eco-club, print double-sided and choose digital notes." });
  const order = { high: 0, medium: 1, low: 2 };
  return out.sort((x, y) => order[x.priority] - order[y.priority]);
}
