import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { WorkModeBadge } from "@/components/WorkModeBadge";
import { Button } from "@/components/ui-kit";
import { mockJobs } from "@/lib/mockData";

export const Route = createFileRoute("/recruiter/dashboard")({ component: Page });

function Page() {
  const [jobs, setJobs] = useState(mockJobs);

  return (
    <div className="min-h-screen bg-bg">
      <Navbar role="recruiter" />
      <main className="mx-auto max-w-5xl space-y-6 px-6 py-10">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold">Your posted jobs</h1>
            <p className="mt-1 text-sm text-text-muted">{jobs.length} active roles · {jobs.reduce((s, j) => s + j.applicants, 0)} applicants</p>
          </div>
          <Link to="/recruiter/post-job"><Button variant="accent">+ Post a job</Button></Link>
        </header>

        <div className="grid gap-4">
          {jobs.map((j) => (
            <div key={j.id} className="rounded-2xl border border-border bg-surface p-5 shadow-soft">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="font-display text-lg font-semibold">{j.role}</h2>
                    <WorkModeBadge mode={j.workMode} />
                  </div>
                  <p className="mt-1 text-sm text-text-muted">{j.company} · {j.location}</p>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="rounded-full bg-[var(--accent-recruiter)]/10 px-3 py-1 text-[var(--accent-recruiter)]">
                    <span className="font-mono">{j.applicants}</span> applicants
                  </span>
                  <button className="text-text-muted hover:text-text-primary">Edit</button>
                  <button onClick={() => setJobs(jobs.filter((x) => x.id !== j.id))} className="text-text-muted hover:text-text-primary">Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
