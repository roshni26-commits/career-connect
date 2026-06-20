import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { EmploymentSwitch } from "@/components/EmploymentSwitch";
import { Button, TextInput } from "@/components/ui-kit";

export const Route = createFileRoute("/recruiter/signup")({ component: Page });

function Page() {
  const [f, setF] = useState({ name: "", company: "" });
  const [status, setStatus] = useState<"Fresher" | "Experienced">("Experienced");
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="mx-auto flex max-w-md flex-col px-6 py-16">
        <h1 className="font-display text-3xl font-bold">Recruiter signup</h1>
        <p className="mt-2 text-sm text-text-muted">Tell us about yourself and your company.</p>
        <form
          onSubmit={(e) => { e.preventDefault(); window.location.href = "/recruiter/dashboard"; }}
          className="mt-8 space-y-4 rounded-2xl border border-border bg-surface p-6 shadow-soft"
        >
          <TextInput label="Full name" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          <TextInput label="Company name" required value={f.company} onChange={(e) => setF({ ...f, company: e.target.value })} />
          <div>
            <span className="mb-2 block text-sm font-medium">Work experience</span>
            <EmploymentSwitch value={status} onChange={setStatus} />
          </div>
          <Button variant="accent" type="submit" className="w-full">Create account</Button>
          <p className="text-center text-sm text-text-muted">
            Have an account? <Link to="/recruiter/login" className="text-[var(--accent-recruiter)]">Sign in</Link>
          </p>
        </form>
      </main>
    </div>
  );
}
