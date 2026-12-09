import { Moon, Sun } from "lucide-react";

/**
 * Light/dark switch. The active theme lives on the <html> element's `dark` class
 * (set before React runs by the inline script in __root.tsx), so the icon is
 * swapped with CSS rather than React state — no hydration mismatch, no flash.
 */
export function ThemeToggle() {
  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("cfc-theme", next ? "dark" : "light");
    } catch {
      /* ignore */
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label="Switch between dark and light theme"
      title="Switch between dark and light theme"
      className="rounded-lg border border-border p-2 text-muted-foreground transition hover:bg-accent hover:text-foreground"
    >
      <Moon className="h-4 w-4 dark:hidden" />
      <Sun className="hidden h-4 w-4 dark:block" />
    </button>
  );
}
