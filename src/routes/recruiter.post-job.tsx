import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { FormSection } from "@/components/FormSection";
import { SkillSlider } from "@/components/SkillSlider";
import { Button, TextArea, TextInput } from "@/components/ui-kit";

export const Route = createFileRoute("/recruiter/post-job")({ component: Page });

function Page() {
  const [job, setJob] = useState({ role: "", description: "", education: "", location: "" });
  const [skills, setSkills] = useState([{ name: "", level: 60 }]);
  const [minStrength, setMinStrength] = useState(70);
  const [portfolio, setPortfolio] = useState(false);
  const [mode, setMode] = useState<"Remote" | "Hybrid" | "Offline">("Hybrid");
  const [salary, setSalary] = useState({ min: 6, max: 12 });

  return (
    <div className="min-h-screen bg-bg">
      <Navbar role="recruiter" />
      <main className="mx-auto max-w-3xl space-y-6 px-6 py-10">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-3xl font-bold">Post a job</h1>
          <Button variant="accent">Publish</Button>
        </header>

        <FormSection title="Role">
          <TextInput label="Job title" required value={job.role} onChange={(e) => setJob({ ...job, role: e.target.value })} />
          <TextArea label="Description" value={job.description} onChange={(e) => setJob({ ...job, description: e.target.value })} />
        </FormSection>

        <FormSection title="Required skills" description="Set minimum % per skill.">
          {skills.map((s, i) => (
            <SkillSlider
              key={i}
              name={s.name}
              level={s.level}
              onChange={(v) => setSkills(skills.map((x, j) => (i === j ? v : x)))}
              onRemove={() => setSkills(skills.filter((_, j) => j !== i))}
            />
          ))}
          <Button variant="ghost" onClick={() => setSkills([...skills, { name: "", level: 60 }])}>+ Add skill</Button>
        </FormSection>

        <FormSection title="Requirements">
          <TextInput label="Education" value={job.education} onChange={(e) => setJob({ ...job, education: e.target.value })} />
          <TextInput label="Location" value={job.location} onChange={(e) => setJob({ ...job, location: e.target.value })} />

          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-medium">Minimum profile strength</span>
              <span className="font-mono">{minStrength}%</span>
            </div>
            <input type="range" min={0} max={100} value={minStrength} onChange={(e) => setMinStrength(Number(e.target.value))} className="w-full accent-[var(--accent-recruiter)]" />
          </div>

          <label className="flex items-center justify-between rounded-xl border border-border bg-bg p-4">
            <div>
              <div className="text-sm font-medium">Portfolio required</div>
              <div className="text-xs text-text-muted">Candidates must submit a portfolio link.</div>
            </div>
            <button
              onClick={() => setPortfolio(!portfolio)}
              className={`relative h-6 w-11 rounded-full transition ${portfolio ? "bg-[var(--accent-recruiter)]" : "bg-border"}`}
            >
              <span className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-transform ${portfolio ? "translate-x-5" : "translate-x-0.5"}`} />
            </button>
          </label>
        </FormSection>

        <FormSection title="Work mode">
          <div className="inline-flex rounded-full border border-border bg-bg p-1">
            {(["Remote", "Hybrid", "Offline"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`rounded-full px-4 py-1.5 text-sm transition ${mode === m ? "bg-[var(--accent-recruiter)] text-white" : "text-text-muted"}`}
              >{m}</button>
            ))}
          </div>
        </FormSection>

        <FormSection title="Salary range (LPA)">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextInput label="Min" type="number" value={salary.min} onChange={(e) => setSalary({ ...salary, min: Number(e.target.value) })} />
            <TextInput label="Max" type="number" value={salary.max} onChange={(e) => setSalary({ ...salary, max: Number(e.target.value) })} />
          </div>
          <p className="font-mono text-sm text-text-muted">Preview: ₹{salary.min}–{salary.max} LPA</p>
        </FormSection>
      </main>
    </div>
  );
}
