import { motion } from "motion/react";
import type { Student } from "@/lib/mockData";
import { ProfileStrengthBadge } from "./ProfileStrengthBadge";

export function CandidateCard({ student }: { student: Student }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
      whileHover={{ y: -3 }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-soft transition-shadow hover:shadow-lift"
    >
      <div className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-[var(--accent-recruiter)]/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative flex items-start gap-4">
        <motion.div
          whileHover={{ rotate: 6, scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
          className="flex size-12 items-center justify-center rounded-full bg-journey font-display text-lg font-bold text-white shadow-soft"
        >
          {student.name.charAt(0)}
        </motion.div>
        <div className="flex-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-semibold">{student.name}</h3>
              <p className="text-sm text-text-muted">{student.jobRole} · {student.status}</p>
            </div>
            <ProfileStrengthBadge value={student.profileStrength} size="sm" />
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {student.skills.slice(0, 4).map((s) => (
              <span key={s.name} className="rounded-md border border-border px-2 py-0.5 text-xs transition-colors hover:border-[var(--primary)]/50">
                {s.name} <span className="font-mono text-text-muted">{s.level}%</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
