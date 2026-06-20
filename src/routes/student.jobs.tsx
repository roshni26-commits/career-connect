import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { JobCard } from "@/components/JobCard";
import { TextInput } from "@/components/ui-kit";
import { mockJobs } from "@/lib/mockData";

export const Route = createFileRoute("/student/jobs")({ component: Page });

function Page() {
  const [q, setQ] = useState("");
  const [mode, setMode] = useState<"All" | "Remote" | "Hybrid" | "Offline">("All");
  const filtered = useMemo(
    () => mockJobs.filter((j) =>
      (mode === "All" || j.workMode === mode) &&
      (j.role.toLowerCase().includes(q.toLowerCase()) || j.company.toLowerCase().includes(q.toLowerCase()))
    ),
    [q, mode]
  );

  return (
    <div className="min-h-screen bg-bg">
      <Navbar role="student" />
      <main className="mx-auto max-w-5xl space-y-6 px-6 py-10">
        <header>
          <h1 className="font-display text-3xl font-bold">Open roles</h1>
          <p className="mt-1 text-sm text-text-muted">Curated opportunities matched to your strength.</p>
        </header>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-[220px]">
            <TextInput placeholder="Search role or company…" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <div className="inline-flex rounded-full border border-border bg-surface p-1 text-sm">
            {(["All", "Remote", "Hybrid", "Offline"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`rounded-full px-3 py-1.5 transition ${mode === m ? "bg-[var(--primary)] text-white" : "text-text-muted hover:text-text-primary"}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          {filtered.map((j) => <JobCard key={j.id} job={j} />)}
          {filtered.length === 0 && <p className="text-center text-sm text-text-muted">No matches.</p>}
        </div>
      </main>
    </div>
  );
}
