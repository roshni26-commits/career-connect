import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { FormSection } from "@/components/FormSection";
import { EmploymentSwitch } from "@/components/EmploymentSwitch";
import { SkillSlider } from "@/components/SkillSlider";
import { Button, TextArea, TextInput } from "@/components/ui-kit";
import { mockStudents, type Project, type Education, type Skill } from "@/lib/mockData";

export const Route = createFileRoute("/student/profile")({ component: Page });

function Page() {
  const seed = mockStudents[0];
  const [basic, setBasic] = useState({
    name: seed.name, jobRole: seed.jobRole, address: seed.address, phone: seed.phone, email: seed.email,
  });
  const [links, setLinks] = useState({ linkedin: seed.linkedin, github: seed.github, portfolio: seed.portfolio ?? "" });
  const [status, setStatus] = useState(seed.status);
  const [exp, setExp] = useState({ company: seed.company ?? "", role: seed.role ?? "" });
  const [skills, setSkills] = useState<Skill[]>(seed.skills);
  const [projects, setProjects] = useState<Project[]>(seed.projects);
  const [education, setEducation] = useState<Education[]>(seed.education);
  const [achievements, setAchievements] = useState<string[]>(seed.achievements);
  const [strengths, setStrengths] = useState<string[]>(seed.strengths);
  const [tagInput, setTagInput] = useState({ a: "", s: "" });

  return (
    <div className="min-h-screen bg-bg">
      <Navbar role="student" />
      <main className="mx-auto max-w-4xl space-y-6 px-6 py-10">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-3xl font-bold">Your profile</h1>
          <Button variant="primary">Save changes</Button>
        </header>

        <FormSection title="Basic info" description="How recruiters identify you.">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextInput label="Name" required value={basic.name} onChange={(e) => setBasic({ ...basic, name: e.target.value })} />
            <TextInput label="Job role" value={basic.jobRole} onChange={(e) => setBasic({ ...basic, jobRole: e.target.value })} />
            <TextInput label="Phone" value={basic.phone} onChange={(e) => setBasic({ ...basic, phone: e.target.value })} />
            <TextInput label="Email" type="email" value={basic.email} onChange={(e) => setBasic({ ...basic, email: e.target.value })} />
            <div className="sm:col-span-2">
              <TextInput label="Address" value={basic.address} onChange={(e) => setBasic({ ...basic, address: e.target.value })} />
            </div>
          </div>
        </FormSection>

        <FormSection title="Links" description="LinkedIn and GitHub are required.">
          <TextInput label="LinkedIn" required value={links.linkedin} onChange={(e) => setLinks({ ...links, linkedin: e.target.value })} />
          <TextInput label="GitHub" required value={links.github} onChange={(e) => setLinks({ ...links, github: e.target.value })} />
          <TextInput label="Portfolio" hint="Optional" value={links.portfolio} onChange={(e) => setLinks({ ...links, portfolio: e.target.value })} />
        </FormSection>

        <FormSection title="Employment status" description="Switch reveals work history when experienced.">
          <EmploymentSwitch value={status} onChange={setStatus} />
          <div
            className="grid gap-4 overflow-hidden transition-all duration-500 ease-out sm:grid-cols-2"
            style={{ maxHeight: status === "Experienced" ? 240 : 0, opacity: status === "Experienced" ? 1 : 0 }}
          >
            <TextInput label="Company name" value={exp.company} onChange={(e) => setExp({ ...exp, company: e.target.value })} />
            <TextInput label="Role" value={exp.role} onChange={(e) => setExp({ ...exp, role: e.target.value })} />
          </div>
        </FormSection>

        <FormSection title="Skills" description="Add a slider for each.">
          {skills.map((s, i) => (
            <SkillSlider
              key={i}
              name={s.name}
              level={s.level}
              onChange={(v) => setSkills(skills.map((x, j) => (i === j ? { ...x, ...v } : x)))}
              onRemove={() => setSkills(skills.filter((_, j) => j !== i))}
            />
          ))}
          <Button variant="ghost" onClick={() => setSkills([...skills, { name: "", level: 50 }])}>
            + Add skill
          </Button>
        </FormSection>

        <FormSection title="Projects" description="Tag each as Major or Minor.">
          {projects.map((p, i) => (
            <div key={p.id} className="rounded-xl border border-border bg-bg p-4">
              <div className="mb-3 flex items-center justify-between">
                <div className="inline-flex rounded-full border border-border bg-surface p-1 text-xs">
                  {(["Major", "Minor"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setProjects(projects.map((x, j) => (i === j ? { ...x, type: t } : x)))}
                      className={`rounded-full px-3 py-1 transition ${p.type === t ? "bg-[var(--primary)] text-white" : "text-text-muted"}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <button onClick={() => setProjects(projects.filter((_, j) => j !== i))} className="text-xs text-text-muted hover:text-text-primary">Remove</button>
              </div>
              <div className="grid gap-3">
                <TextInput placeholder="Title" value={p.title} onChange={(e) => setProjects(projects.map((x, j) => (i === j ? { ...x, title: e.target.value } : x)))} />
                <TextArea placeholder="Description" value={p.description} onChange={(e) => setProjects(projects.map((x, j) => (i === j ? { ...x, description: e.target.value } : x)))} />
                <TextInput placeholder="Tech (comma separated)" value={p.tech.join(", ")} onChange={(e) => setProjects(projects.map((x, j) => (i === j ? { ...x, tech: e.target.value.split(",").map((t) => t.trim()) } : x)))} />
                <TextInput placeholder="Link" value={p.link ?? ""} onChange={(e) => setProjects(projects.map((x, j) => (i === j ? { ...x, link: e.target.value } : x)))} />
              </div>
            </div>
          ))}
          <Button variant="ghost" onClick={() => setProjects([...projects, { id: `p${Date.now()}`, title: "", type: "Minor", description: "", tech: [] }])}>
            + Add project
          </Button>
        </FormSection>

        <FormSection title="Education">
          {education.map((e, i) => (
            <div key={i} className="grid gap-3 rounded-xl border border-border bg-bg p-4 sm:grid-cols-2">
              <TextInput placeholder="Degree" value={e.degree} onChange={(ev) => setEducation(education.map((x, j) => (i === j ? { ...x, degree: ev.target.value } : x)))} />
              <TextInput placeholder="Institution" value={e.institution} onChange={(ev) => setEducation(education.map((x, j) => (i === j ? { ...x, institution: ev.target.value } : x)))} />
              <TextInput placeholder="Year" value={e.year} onChange={(ev) => setEducation(education.map((x, j) => (i === j ? { ...x, year: ev.target.value } : x)))} />
              <TextInput placeholder="Percentage / CGPA" value={e.score} onChange={(ev) => setEducation(education.map((x, j) => (i === j ? { ...x, score: ev.target.value } : x)))} />
            </div>
          ))}
          <Button variant="ghost" onClick={() => setEducation([...education, { degree: "", institution: "", year: "", score: "" }])}>
            + Add education
          </Button>
        </FormSection>

        <TagSection title="Achievements" tags={achievements} setTags={setAchievements} input={tagInput.a} setInput={(v) => setTagInput({ ...tagInput, a: v })} />
        <TagSection title="Strengths" tags={strengths} setTags={setStrengths} input={tagInput.s} setInput={(v) => setTagInput({ ...tagInput, s: v })} />
      </main>
    </div>
  );
}

function TagSection({
  title, tags, setTags, input, setInput,
}: { title: string; tags: string[]; setTags: (t: string[]) => void; input: string; setInput: (v: string) => void }) {
  const add = () => {
    const v = input.trim();
    if (!v) return;
    setTags([...tags, v]); setInput("");
  };
  return (
    <FormSection title={title}>
      <div className="flex flex-wrap gap-2">
        {tags.map((t, i) => (
          <span key={i} className="inline-flex items-center gap-1 rounded-full bg-[var(--primary)]/10 px-3 py-1 text-sm text-[var(--primary)]">
            {t}
            <button onClick={() => setTags(tags.filter((_, j) => j !== i))} className="text-xs opacity-60 hover:opacity-100">×</button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <TextInput placeholder={`Add ${title.toLowerCase().slice(0, -1)}…`} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), add())} />
        <Button variant="ghost" onClick={add}>Add</Button>
      </div>
    </FormSection>
  );
}
