import type { ReactNode } from "react";
import { Reveal } from "./motion-utils";

export function FormSection({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <Reveal>
      <section className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-soft transition-all duration-300 hover:shadow-lift">
        <div className="pointer-events-none absolute -left-px top-0 h-full w-[2px] origin-top scale-y-0 bg-journey transition-transform duration-500 group-hover:scale-y-100" />
        <header className="mb-5">
          <h2 className="font-display text-lg font-semibold">{title}</h2>
          {description && <p className="mt-1 text-sm text-text-muted">{description}</p>}
        </header>
        <div className="space-y-4">{children}</div>
      </section>
    </Reveal>
  );
}
