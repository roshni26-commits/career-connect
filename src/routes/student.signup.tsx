import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Button, TextInput } from "@/components/ui-kit";

export const Route = createFileRoute("/student/signup")({ component: Page });

function Page() {
  const [f, setF] = useState({ name: "", email: "", pw: "" });
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="mx-auto flex max-w-md flex-col px-6 py-16">
        <h1 className="font-display text-3xl font-bold">Start your journey</h1>
        <p className="mt-2 text-sm text-text-muted">Build a profile that grows with you.</p>
        <form
          onSubmit={(e) => { e.preventDefault(); window.location.href = "/student/profile"; }}
          className="mt-8 space-y-4 rounded-2xl border border-border bg-surface p-6 shadow-soft"
        >
          <TextInput label="Full name" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          <TextInput label="Email" type="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
          <TextInput label="Password" type="password" required value={f.pw} onChange={(e) => setF({ ...f, pw: e.target.value })} />
          <Button variant="primary" type="submit" className="w-full">Create account</Button>
          <p className="text-center text-sm text-text-muted">
            Already have one? <Link to="/student/login" className="text-[var(--primary)]">Sign in</Link>
          </p>
        </form>
      </main>
    </div>
  );
}
