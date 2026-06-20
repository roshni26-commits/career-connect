import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { CandidateCard } from "@/components/CandidateCard";
import { mockStudents } from "@/lib/mockData";

export const Route = createFileRoute("/recruiter/candidates")({ component: Page });

function Page() {
  const [minStrength, setMinStrength] = useState(0);
  const [minSkill, setMinSkill] = useState(0);

  const filtered = useMemo(
    () => mockStudents.filter((s) =>
      s.profileStrength >= minStrength &&
      s.skills.some((sk) => sk.level >= minSkill)
    ),
    [minStrength, minSkill]
  );

  return (
    <div className="min-h-screen bg-bg">
      <Navbar role="recruiter" />
      <main className="mx-auto max-w-5xl space-y-6 px-6 py-10">
        <header>
          <h1 className="font-display text-3xl font-bold">Candidate pool</h1>
          <p className="mt-1 text-sm text-text-muted">Filter by signal, not by gut feel.</p>
        </header>

        <div className="grid gap-4 rounded-2xl border border-border bg-surface p-5 shadow-soft sm:grid-cols-2">
          <Range label="Min profile strength" value={minStrength} onChange={setMinStrength} />
          <Range label="At least one skill ≥" value={minSkill} onChange={setMinSkill} />
        </div>

        <div className="grid gap-4">
          {filtered.map((s) => <CandidateCard key={s.id} student={s} />)}
          {filtered.length === 0 && <p className="text-center text-sm text-text-muted">No candidates match.</p>}
        </div>
      </main>
    </div>
  );
}

function Range({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="font-mono">{value}%</span>
      </div>
      <input type="range" min={0} max={100} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-[var(--accent-recruiter)]" />
    </div>
  );
}
