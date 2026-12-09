import { Link } from "@tanstack/react-router";
import { BarChart3, BookOpen, Calculator, GitCompare, Leaf, Menu, X } from "lucide-react";
import { useState } from "react";

const NAV = [
  { to: "/", label: "Calculator", icon: Calculator },
  { to: "/results", label: "Results", icon: BarChart3 },
  { to: "/compare", label: "Compare Scenarios", icon: GitCompare },
  { to: "/methodology", label: "Methodology", icon: BookOpen },
] as const;

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="flex flex-col gap-1 p-3">
      {NAV.map(({ to, label, icon: Icon }) => (
        <Link key={to} to={to} onClick={onNavigate} activeOptions={{ exact: true }}
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          activeProps={{ className: "!bg-primary !text-primary-foreground shadow-sm" }}>
          <Icon className="h-4 w-4" />{label}
        </Link>
      ))}
    </nav>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground"><Leaf className="h-5 w-5" /></div>
      <div className="leading-tight">
        <div className="font-display text-base font-semibold">CarbonLens</div>
        <div className="text-xs text-muted-foreground">Campus footprint</div>
      </div>
    </div>
  );
}

export function Sidebar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-card lg:flex">
        <div className="border-b border-border p-5"><Brand /></div>
        <NavList />
        <div className="mt-auto m-3 rounded-xl bg-secondary p-4 text-xs text-secondary-foreground">
          All factors are <strong>illustrative demo values</strong> for education.
        </div>
      </aside>
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-card/95 px-4 py-3 backdrop-blur lg:hidden">
        <Brand />
        <button aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="rounded-md p-2 hover:bg-accent">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>
      {open && <div className="fixed inset-x-0 top-[61px] z-20 border-b border-border bg-card shadow-lg lg:hidden"><NavList onNavigate={() => setOpen(false)} /></div>}
    </>
  );
}
