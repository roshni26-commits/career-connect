import { useTheme } from "@/lib/theme";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-surface text-text-muted transition-colors hover:text-text-primary"
    >
      {theme === "light" ? "☾" : "☀"}
    </button>
  );
}
