import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Navbar } from "@/components/Navbar";
import { FadeIn } from "@/components/motion-utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CareerConnect — Where students meet recruiters" },
      { name: "description", content: "Pick your path: student or recruiter. Build a portfolio, post a role, find a match." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-bg">
      {/* Ambient background orbs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-32 top-10 size-[420px] rounded-full bg-[var(--fresher)]/25 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, 40, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-32 top-40 size-[460px] rounded-full bg-[var(--experienced)]/25 blur-[120px]"
        />
      </div>

      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1 text-xs text-text-muted backdrop-blur"
            >
              <motion.span
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="size-1.5 rounded-full bg-journey"
              />
              A career journey, designed.
            </motion.span>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
              Where students meet{" "}
              <span className="relative inline-block">
                <span className="bg-journey bg-clip-text text-transparent">recruiters</span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.6, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
                  className="absolute -bottom-1 left-0 h-1 w-full origin-left rounded-full bg-journey opacity-60"
                />
              </span>
              .
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="mt-5 text-base text-text-muted sm:text-lg">
              Build a portfolio that grows from Fresher to Experienced. Post a role that finds the right
              match. CareerConnect is the calm, modern hiring layer for early careers.
            </p>
          </FadeIn>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl gap-6 sm:grid-cols-2">
          <RoleCard
            to="/student/login"
            title="I'm a Student"
            desc="Showcase skills, projects and certifications. Discover roles that match your strength."
            accent="primary"
            delay={0.3}
            icon={
              <svg viewBox="0 0 48 48" className="size-10" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 18l18-8 18 8-18 8L6 18z" />
                <path d="M14 22v8c0 3 4 6 10 6s10-3 10-6v-8" />
                <path d="M42 18v10" strokeLinecap="round" />
              </svg>
            }
          />
          <RoleCard
            to="/recruiter/login"
            title="I'm a Recruiter"
            desc="Post structured roles with skill thresholds. Browse candidates filtered by real signals."
            accent="recruiter"
            delay={0.4}
            icon={
              <svg viewBox="0 0 48 48" className="size-10" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="8" y="14" width="32" height="26" rx="3" />
                <path d="M18 14v-4h12v4" />
                <path d="M8 24h32" />
              </svg>
            }
          />
        </div>

        <div className="mt-20 grid gap-4 text-sm text-text-muted sm:grid-cols-3">
          {[
            { k: "Profile strength", v: "Track growth signals" },
            { k: "Skill thresholds", v: "Match by real % levels" },
            { k: "Fresher → Experienced", v: "One profile, evolving" },
          ].map((f, i) => (
            <FadeIn key={f.k} delay={0.5 + i * 0.08}>
              <motion.div
                whileHover={{ y: -3 }}
                className="rounded-xl border border-border bg-surface/80 p-4 backdrop-blur transition-shadow hover:shadow-soft"
              >
                <div className="font-display text-sm font-semibold text-text-primary">{f.k}</div>
                <div className="mt-1">{f.v}</div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </main>
    </div>
  );
}

function RoleCard({
  to, title, desc, accent, icon, delay = 0,
}: { to: string; title: string; desc: string; accent: "primary" | "recruiter"; icon: React.ReactNode; delay?: number }) {
  const color = accent === "primary" ? "var(--primary)" : "var(--accent-recruiter)";
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const }}
      whileHover={{ y: -6 }}
    >
      <Link
        to={to}
        className="group relative block overflow-hidden rounded-2xl border border-border bg-surface p-8 shadow-soft transition-shadow duration-300 hover:shadow-lift"
      >
        <motion.div
          className="absolute -right-10 -top-10 size-40 rounded-full opacity-10 transition-all duration-500 group-hover:opacity-25 group-hover:scale-125"
          style={{ background: color }}
        />
        <motion.div
          whileHover={{ rotate: -8, scale: 1.1 }}
          transition={{ type: "spring", stiffness: 250, damping: 12 }}
          style={{ color }}
          className="relative mb-5 inline-block"
        >
          {icon}
        </motion.div>
        <h2 className="font-display text-2xl font-bold">{title}</h2>
        <p className="mt-2 text-sm text-text-muted">{desc}</p>
        <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium" style={{ color }}>
          Get started
          <motion.span
            className="inline-block"
            initial={{ x: 0 }}
            whileHover={{ x: 4 }}
          >→</motion.span>
        </div>
      </Link>
    </motion.div>
  );
}
