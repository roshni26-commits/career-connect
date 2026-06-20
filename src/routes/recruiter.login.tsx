import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Button, TextInput } from "@/components/ui-kit";

export const Route = createFileRoute("/recruiter/login")({ component: Page });

function Page() {
  const [f, setF] = useState({ email: "", pw: "" });
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="mx-auto flex max-w-md flex-col px-6 py-16">
        <h1 className="font-display text-3xl font-bold">Recruiter sign in</h1>
        <p className="mt-2 text-sm text-text-muted">Welcome back. Let's find your next hire.</p>
        <form
          onSubmit={(e) => { e.preventDefault(); window.location.href = "/recruiter/dashboard"; }}
          className="mt-8 space-y-4 rounded-2xl border border-border bg-surface p-6 shadow-soft"
        >
          <TextInput label="Email" type="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
          <TextInput label="Password" type="password" required value={f.pw} onChange={(e) => setF({ ...f, pw: e.target.value })} />
          <Button variant="accent" type="submit" className="w-full">Sign in</Button>
          <p className="text-center text-sm text-text-muted">
            New? <Link to="/recruiter/signup" className="text-[var(--accent-recruiter)]">Create an account</Link>
          </p>
        </form>
      </main>
    </div>
  );
}
