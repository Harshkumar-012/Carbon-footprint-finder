import { Link } from "@tanstack/react-router";
import { Brand, NAV } from "./Navbar";
export function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div className="space-y-3"><Brand /><p className="max-w-xs text-sm text-muted-foreground">A weekly carbon footprint tool for students, sustainability learners and campus eco-clubs.</p></div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Navigate</h4>
          <ul className="space-y-2 text-sm">{NAV.map((n) => <li key={n.to}><Link to={n.to} className="text-muted-foreground hover:text-foreground">{n.label}</Link></li>)}</ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">About the data</h4>
          <p className="text-sm text-muted-foreground">Emission factors are illustrative demo values for education, not verified universal factors. Results are estimates in kg CO₂e.</p>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} CarbonLens · Campus Sustainability Analytics · B.Tech project demo</div>
    </footer>
  );
}
