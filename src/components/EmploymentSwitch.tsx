type Props = {
  value: "Fresher" | "Experienced";
  onChange: (v: "Fresher" | "Experienced") => void;
  size?: "sm" | "md";
};

export function EmploymentSwitch({ value, onChange, size = "md" }: Props) {
  const isExp = value === "Experienced";
  const h = size === "sm" ? "h-9" : "h-11";
  return (
    <div
      className={`relative inline-flex ${h} items-center rounded-full border border-border bg-surface p-1 shadow-soft`}
      role="tablist"
      aria-label="Employment status"
    >
      <span
        className="absolute top-1 bottom-1 left-1 rounded-full transition-all duration-500 ease-out"
        style={{
          width: "calc(50% - 0.25rem)",
          transform: isExp ? "translateX(100%)" : "translateX(0)",
          background: isExp ? "var(--experienced)" : "var(--fresher)",
          boxShadow: "0 4px 14px -4px rgba(0,0,0,0.2)",
        }}
      />
      {(["Fresher", "Experienced"] as const).map((v) => {
        const active = v === value;
        return (
          <button
            key={v}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(v)}
            className={`relative z-10 flex-1 rounded-full px-5 text-sm font-medium transition-colors ${
              active ? "text-white" : "text-text-muted hover:text-text-primary"
            }`}
          >
            {v}
          </button>
        );
      })}
    </div>
  );
}
