import { Link, useLocation } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ThemeToggle } from "./ThemeToggle";

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  const location = useLocation();
  const active = location.pathname === to;
  return (
    <Link to={to} className="relative px-1 py-1 text-text-muted transition-colors hover:text-text-primary">
      <span className={active ? "text-text-primary" : ""}>{children}</span>
      {active && (
        <motion.span
          layoutId="nav-underline"
          className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-journey"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
    </Link>
  );
}

export function Navbar({ role }: { role?: "student" | "recruiter" }) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
      className="sticky top-0 z-40 border-b border-border bg-bg/70 backdrop-blur-lg"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="group flex items-center gap-2">
          <motion.span
            whileHover={{ rotate: 90, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="inline-block size-6 rounded-md bg-journey shadow-soft"
          />
          <span className="font-display text-lg font-bold tracking-tight">CareerConnect</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm md:flex">
          {role === "student" && (
            <>
              <NavLink to="/student/dashboard">Dashboard</NavLink>
              <NavLink to="/student/profile">Profile</NavLink>
              <NavLink to="/student/jobs">Jobs</NavLink>
            </>
          )}
          {role === "recruiter" && (
            <>
              <NavLink to="/recruiter/dashboard">Dashboard</NavLink>
              <NavLink to="/recruiter/post-job">Post Job</NavLink>
              <NavLink to="/recruiter/candidates">Candidates</NavLink>
            </>
          )}
        </nav>
        <ThemeToggle />
      </div>
    </motion.header>
  );
}
