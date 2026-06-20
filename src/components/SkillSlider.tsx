import { motion } from "motion/react";

type Props = {
  name: string;
  level: number;
  onChange?: (v: { name: string; level: number }) => void;
  onRemove?: () => void;
  readOnly?: boolean;
};

export function SkillSlider({ name, level, onChange, onRemove, readOnly }: Props) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-surface p-3 transition-colors hover:border-[var(--primary)]/40">
      <motion.div
        className="pointer-events-none absolute inset-y-0 left-0 bg-journey opacity-[0.08]"
        initial={{ width: 0 }}
        animate={{ width: `${level}%` }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
      />
      <div className="relative flex flex-wrap items-center gap-3">
        <input
          value={name}
          readOnly={readOnly}
          onChange={(e) => onChange?.({ name: e.target.value, level })}
          placeholder="Skill name"
          className="min-w-[140px] flex-1 rounded-md border border-border bg-bg px-3 py-2 text-sm outline-none focus:border-[var(--primary)]"
        />
        <input
          type="range"
          min={0}
          max={100}
          value={level}
          disabled={readOnly}
          onChange={(e) => onChange?.({ name, level: Number(e.target.value) })}
          className="flex-1 accent-[var(--primary)]"
        />
        <span className="w-14 text-right font-mono text-sm tabular-nums">{level}%</span>
        {onRemove && (
          <button onClick={onRemove} className="text-xs text-text-muted transition-colors hover:text-text-primary">
            Remove
          </button>
        )}
      </div>
    </div>
  );
}
