import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Button, TextInput } from "@/components/ui-kit";

export const Route = createFileRoute("/student/login")({ component: Page });

function Page() {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="mx-auto flex max-w-md flex-col px-6 py-16">
        <h1 className="font-display text-3xl font-bold">Welcome back, student</h1>
        <p className="mt-2 text-sm text-text-muted">Sign in to continue building your profile.</p>
        <form
          onSubmit={(e) => { e.preventDefault(); window.location.href = "/student/dashboard"; }}
          className="mt-8 space-y-4 rounded-2xl border border-border bg-surface p-6 shadow-soft"
        >
          <TextInput label="Email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <TextInput label="Password" type="password" required value={pw} onChange={(e) => setPw(e.target.value)} />
          <Button variant="primary" type="submit" className="w-full">Sign in</Button>
          <p className="text-center text-sm text-text-muted">
            New here? <Link to="/student/signup" className="text-[var(--primary)]">Create an account</Link>
          </p>
        </form>
      </main>
    </div>
  );
}
