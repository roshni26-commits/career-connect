import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import type { Job } from "@/lib/mockData";
import { WorkModeBadge } from "./WorkModeBadge";

export function JobCard({ job }: { job: Job }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
      whileHover={{ y: -4 }}
    >
      <Link
        to="/student/jobs/$id"
        params={{ id: job.id }}
        className="group relative block overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-soft transition-shadow hover:shadow-lift"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--primary)]/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="mb-2 flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold transition-colors group-hover:text-[var(--primary)]">{job.role}</h3>
            <p className="text-sm text-text-muted">{job.company} · {job.location}</p>
          </div>
          <WorkModeBadge mode={job.workMode} />
        </div>
        <p className="line-clamp-2 text-sm text-text-muted">{job.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <span className="font-mono tabular-nums text-text-primary">
            ₹{job.salaryMin}–{job.salaryMax} LPA
          </span>
          <span className="text-text-muted">·</span>
          <span className="text-text-muted">Min strength <span className="font-mono">{job.minStrength}%</span></span>
          <span className="ml-auto text-xs text-text-muted">{job.postedAt}</span>
        </div>
      </Link>
    </motion.div>
  );
}
