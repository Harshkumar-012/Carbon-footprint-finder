import { Link } from "@tanstack/react-router";
import { BarChart3, BookOpen, Calculator, GitCompare, Home, Leaf, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { ThemeToggle } from "./ThemeToggle";

export const NAV = [
  { to: "/", label: "Home", icon: Home },
  { to: "/calculator", label: "Calculator", icon: Calculator },
  { to: "/results", label: "Results Dashboard", icon: BarChart3 },
  { to: "/compare", label: "Compare Scenarios", icon: GitCompare },
  { to: "/methodology", label: "Methodology", icon: BookOpen },
] as const;

export function Brand({ compact }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 overflow-hidden">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground"><Leaf className="h-5 w-5" /></span>
      {!compact && (
        <span className="whitespace-nowrap leading-tight">
          <span className="block font-display text-base font-semibold">CarbonLens</span>
          <span className="block text-[11px] text-muted-foreground">Campus Sustainability Analytics</span>
        </span>
      )}
    </Link>
  );
}

function NavLinks({ compact, onNavigate }: { compact?: boolean; onNavigate?: () => void }) {
  return (
    <nav className="flex flex-col gap-1 p-3">
      {NAV.map(({ to, label, icon: Icon }) => (
        <Link key={to} to={to} onClick={onNavigate} title={compact ? label : undefined} activeOptions={{ exact: true }}
          className={`flex items-center gap-3 rounded-lg py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground ${compact ? "justify-center px-0" : "px-3"}`}
          activeProps={{ className: "!bg-primary !text-primary-foreground shadow-sm" }}>
          <Icon className="h-4 w-4 shrink-0" />{!compact && <span className="whitespace-nowrap">{label}</span>}
        </Link>
      ))}
    </nav>
  );
}

/** Dashboard shell: left sidebar that slides open/closed (collapses to icons on desktop, drawer on mobile). */
export function AppShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => { setCollapsed(localStorage.getItem("cfc-sidebar") === "collapsed"); }, []);
  const toggleDesktop = () => { const n = !collapsed; setCollapsed(n); localStorage.setItem("cfc-sidebar", n ? "collapsed" : "open"); };

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <aside className={`sticky top-0 hidden h-screen shrink-0 flex-col border-r border-border bg-card transition-[width] duration-300 ease-in-out lg:flex ${collapsed ? "w-[72px]" : "w-64"}`}>
        <div className={`flex h-16 items-center border-b border-border ${collapsed ? "justify-center px-2" : "px-4"}`}><Brand compact={collapsed} /></div>
        <NavLinks compact={collapsed} />
        {!collapsed && <div className="m-3 mt-auto rounded-xl bg-secondary p-4 text-xs text-secondary-foreground">Factors are <strong>illustrative demo values</strong> for education.</div>}
      </aside>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-50 lg:hidden ${mobileOpen ? "" : "pointer-events-none"}`}>
        <div onClick={() => setMobileOpen(false)} className={`absolute inset-0 bg-foreground/40 transition-opacity duration-300 ${mobileOpen ? "opacity-100" : "opacity-0"}`} />
        <aside className={`absolute inset-y-0 left-0 flex w-72 flex-col bg-card shadow-xl transition-transform duration-300 ease-in-out ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex h-16 items-center justify-between border-b border-border px-4">
            <Brand />
            <button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="rounded-md p-2 hover:bg-accent"><X className="h-5 w-5" /></button>
          </div>
          <NavLinks onNavigate={() => setMobileOpen(false)} />
        </aside>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-card/90 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button aria-label="Open menu" onClick={() => setMobileOpen(true)} className="rounded-lg border border-border p-2 hover:bg-accent lg:hidden"><PanelLeftOpen className="h-4 w-4" /></button>
            <button aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} onClick={toggleDesktop} className="hidden rounded-lg border border-border p-2 hover:bg-accent lg:inline-flex">
              {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
            </button>
            <span className="lg:hidden"><Brand compact /></span>
          </div>
          <ThemeToggle />
        </header>
        {children}
      </div>
    </div>
  );
}
