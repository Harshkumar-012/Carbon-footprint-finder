import { Link } from "@tanstack/react-router";
import { Leaf, Menu, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/calculator", label: "Calculator" },
  { to: "/results", label: "Results Dashboard" },
  { to: "/compare", label: "Compare Scenarios" },
  { to: "/methodology", label: "Methodology" },
] as const;

export function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground"><Leaf className="h-5 w-5" /></span>
      <span className="leading-tight">
        <span className="block font-display text-base font-semibold">CarbonLens</span>
        <span className="block text-[11px] text-muted-foreground">Campus Sustainability Analytics</span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const cls = "rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground";
  const active = { className: "!bg-secondary !text-primary" };
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Brand />
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => <Link key={n.to} to={n.to} className={cls} activeProps={active} activeOptions={{ exact: true }}>{n.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
        <ThemeToggle />
        <button aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="rounded-md p-2 hover:bg-accent lg:hidden">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-4 py-3 lg:hidden">
          {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className={cls} activeProps={active} activeOptions={{ exact: true }}>{n.label}</Link>)}
        </nav>
      )}
    </header>
  );
}
