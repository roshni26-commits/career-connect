import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { EmploymentSwitch } from "@/components/EmploymentSwitch";
import { ProfileStrengthBadge } from "@/components/ProfileStrengthBadge";
import { Button } from "@/components/ui-kit";
import { CountUp, FadeIn } from "@/components/motion-utils";
import { motion } from "motion/react";
import { mockStudents } from "@/lib/mockData";

export const Route = createFileRoute("/student/dashboard")({ component: Page });

function Page() {
  const student = mockStudents[0];
  const [status, setStatus] = useState(student.status);

  const stats = [
    { label: "Skills", value: student.skills.length },
    { label: "Projects", value: student.projects.length },
    { label: "Profile completeness", value: `${student.profileStrength}%` },
  ];

  return (
    <div className="min-h-screen bg-bg">
      <Navbar role="student" />
      <main className="mx-auto max-w-6xl space-y-8 px-6 py-10">
        <FadeIn>
          <section className="relative overflow-hidden rounded-3xl border border-border bg-surface p-8 shadow-soft">
            <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-journey opacity-10 blur-3xl" />
            <div className="relative flex flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <motion.div
                  whileHover={{ rotate: 6, scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 250, damping: 15 }}
                  className="flex size-16 items-center justify-center rounded-2xl bg-journey font-display text-2xl font-bold text-white shadow-lift"
                >
                  {student.name.charAt(0)}
                </motion.div>
                <div>
                  <h1 className="font-display text-2xl font-bold">{student.name}</h1>
                  <p className="text-sm text-text-muted">{student.jobRole} · {student.address}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-xs text-text-muted">Profile Strength</div>
                  <div className="font-display text-lg font-semibold">
                    <CountUp value={student.profileStrength} suffix="%" />
                  </div>
                </div>
                <ProfileStrengthBadge value={student.profileStrength} />
              </div>
            </div>

            <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-medium uppercase tracking-wider text-text-muted">Career status</div>
                <p className="mt-1 text-sm text-text-muted">Switch as your journey evolves.</p>
              </div>
              <EmploymentSwitch value={status} onChange={setStatus} />
            </div>
          </section>
        </FadeIn>

        <section className="grid gap-4 sm:grid-cols-3">
          {stats.map((s, i) => (
            <FadeIn key={s.label} delay={0.1 + i * 0.08}>
              <motion.div
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-soft transition-shadow hover:shadow-lift"
              >
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-journey transition-transform duration-500 group-hover:scale-x-100" />
                <div className="text-xs uppercase tracking-wider text-text-muted">{s.label}</div>
                <div className="mt-2 font-display text-3xl font-bold">
                  <span className="font-mono">
                    {typeof s.value === "number" ? <CountUp value={s.value} /> : s.value}
                  </span>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </section>

        <FadeIn delay={0.4}>
          <section className="flex flex-wrap gap-3">
            <Link to="/student/profile"><Button variant="primary">Edit profile</Button></Link>
            <Link to="/student/jobs"><Button variant="ghost">Browse jobs</Button></Link>
          </section>
        </FadeIn>
      </main>
    </div>
  );
}
