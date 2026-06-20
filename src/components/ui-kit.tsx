import type { ButtonHTMLAttributes, ReactNode } from "react";
import { motion } from "motion/react";

type Variant = "primary" | "accent" | "ghost";

export function Button({
  variant = "primary",
  children,
  className = "",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; children: ReactNode }) {
  const base =
    "relative inline-flex items-center justify-center overflow-hidden rounded-xl px-5 py-2.5 text-sm font-medium transition-all disabled:opacity-50 disabled:pointer-events-none";
  const styles: Record<Variant, string> = {
    primary:
      "bg-[var(--primary)] text-[var(--primary-foreground)] shadow-soft hover:shadow-lift",
    accent:
      "bg-[var(--accent-recruiter)] text-[var(--accent-recruiter-foreground)] shadow-soft hover:shadow-lift",
    ghost:
      "border border-border bg-surface text-text-primary hover:bg-bg hover:border-[var(--primary)]/40",
  };
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={`${base} ${styles[variant]} ${className}`}
      {...(rest as React.ComponentProps<typeof motion.button>)}
    >
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      {variant !== "ghost" && (
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full hover:translate-x-full" />
      )}
    </motion.button>
  );
}

export function TextInput({
  label,
  required,
  hint,
  className = "",
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { label?: string; hint?: string }) {
  return (
    <label className="block">
      {label && (
        <span className="mb-1.5 block text-sm font-medium text-text-primary">
          {label} {required && <span className="text-[var(--primary)]">*</span>}
        </span>
      )}
      <input
        {...rest}
        className={`w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm outline-none transition-all placeholder:text-text-muted focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/15 ${className}`}
      />
      {hint && <span className="mt-1 block text-xs text-text-muted">{hint}</span>}
    </label>
  );
}

export function TextArea({
  label,
  ...rest
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }) {
  return (
    <label className="block">
      {label && <span className="mb-1.5 block text-sm font-medium">{label}</span>}
      <textarea
        rows={4}
        {...rest}
        className="w-full resize-y rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm outline-none transition-all focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/15"
      />
    </label>
  );
}
