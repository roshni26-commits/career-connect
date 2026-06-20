import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { WorkModeBadge } from "@/components/WorkModeBadge";
import { Button } from "@/components/ui-kit";
import { mockJobs } from "@/lib/mockData";

export const Route = createFileRoute("/student/jobs/$id")({ component: Page });

function Page() {
  const { id } = Route.useParams();
  const job = mockJobs.find((j) => j.id === id);

  if (!job) {
    return (
      <div className="min-h-screen bg-bg">
        <Navbar role="student" />
        <main className="mx-auto max-w-3xl px-6 py-20 text-center">
          <h1 className="font-display text-2xl font-bold">Job not found</h1>
          <Link to="/student/jobs" className="mt-4 inline-block text-[var(--primary)]">← Back to jobs</Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      <Navbar role="student" />
      <main className="mx-auto max-w-3xl space-y-6 px-6 py-10">
        <Link to="/student/jobs" className="text-sm text-text-muted hover:text-text-primary">← All jobs</Link>

        <header className="rounded-3xl border border-border bg-surface p-8 shadow-soft">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="font-display text-3xl font-bold">{job.role}</h1>
              <p className="mt-1 text-text-muted">{job.company} · {job.location}</p>
            </div>
            <WorkModeBadge mode={job.workMode} />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <span className="font-mono tabular-nums text-lg">₹{job.salaryMin}–{job.salaryMax} LPA</span>
            <span className="text-text-muted">Posted {job.postedAt}</span>
            <span className="text-text-muted">{job.applicants} applicants</span>
          </div>
          <p className="mt-6 text-sm text-text-primary">{job.description}</p>
          <Button variant="primary" className="mt-6">Apply now</Button>
        </header>

        <section className="rounded-2xl border border-border bg-surface p-6 shadow-soft">
          <h2 className="font-display text-lg font-semibold">Required skills</h2>
          <div className="mt-4 space-y-3">
            {job.requiredSkills.map((s) => (
              <div key={s.name} className="flex items-center justify-between rounded-xl border border-border bg-bg px-4 py-3">
                <span className="font-medium">{s.name}</span>
                <span className="text-sm text-text-muted">min <span className="font-mono">{s.min}%</span></span>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <Info label="Education" value={job.education} />
          <Info label="Min profile strength" value={`${job.minStrength}%`} mono />
          <Info label="Portfolio required" value={job.portfolioRequired ? "Yes" : "No"} />
          <Info label="Work mode" value={job.workMode} />
        </section>
      </main>
    </div>
  );
}

function Info({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-soft">
      <div className="text-xs uppercase tracking-wider text-text-muted">{label}</div>
      <div className={`mt-1 font-semibold ${mono ? "font-mono" : ""}`}>{value}</div>
    </div>
  );
}
