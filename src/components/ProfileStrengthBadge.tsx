import { motion } from "motion/react";
import { CountUp } from "./motion-utils";

export function ProfileStrengthBadge({ value, size = "md" }: { value: number; size?: "sm" | "md" }) {
  const dim = size === "sm" ? 44 : 64;
  const stroke = size === "sm" ? 4 : 6;
  const r = (dim - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: dim, height: dim }}>
      <svg width={dim} height={dim} className="-rotate-90">
        <circle cx={dim / 2} cy={dim / 2} r={r} stroke="var(--border)" strokeWidth={stroke} fill="none" />
        <motion.circle
          cx={dim / 2}
          cy={dim / 2}
          r={r}
          stroke="url(#journey)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] as const }}
          fill="none"
        />
        <defs>
          <linearGradient id="journey" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7C9CF0" />
            <stop offset="100%" stopColor="#E8A85C" />
          </linearGradient>
        </defs>
      </svg>
      <span className={`absolute font-mono font-medium tabular-nums ${size === "sm" ? "text-[11px]" : "text-sm"}`}>
        <CountUp value={value} suffix="%" />
      </span>
    </div>
  );
}
