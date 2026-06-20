import type { Project } from "@/lib/mockData";

export function ProjectCard({ project }: { project: Project }) {
  const isMajor = project.type === "Major";
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-soft transition hover:shadow-lift">
      <div className="mb-2 flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold">{project.title}</h3>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
            isMajor ? "bg-[var(--primary)]/10 text-[var(--primary)]" : "bg-[var(--fresher)]/15 text-[var(--fresher)]"
          }`}
        >
          {project.type}
        </span>
      </div>
      <p className="text-sm text-text-muted">{project.description}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <span key={t} className="rounded-md border border-border px-2 py-0.5 font-mono text-[11px] text-text-muted">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
