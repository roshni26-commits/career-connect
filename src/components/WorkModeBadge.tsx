import type { WorkMode } from "@/lib/mockData";

const styles: Record<WorkMode, string> = {
  Remote: "bg-[var(--fresher)]/15 text-[var(--fresher)]",
  Hybrid: "bg-[var(--primary)]/10 text-[var(--primary)]",
  Offline: "bg-[var(--experienced)]/15 text-[var(--experienced)]",
};

export function WorkModeBadge({ mode }: { mode: WorkMode }) {
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[mode]}`}>{mode}</span>
  );
}
