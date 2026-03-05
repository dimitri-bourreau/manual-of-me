"use client";

type ManualSectionProps = {
  title: string;
  children: React.ReactNode;
};

export function ManualSection({ title, children }: ManualSectionProps) {
  return (
    <div className="space-y-2">
      <h3
        className="text-xs font-semibold uppercase tracking-wider"
        style={{ color: "var(--manual-text)", opacity: 0.7 }}
      >
        {title}
      </h3>
      <div className="space-y-1.5">{children}</div>
    </div>
  );
}

type ManualFieldProps = {
  label: string;
  value: string | string[];
  translationMap?: Record<string, string>;
};

export function ManualField({ label, value, translationMap }: ManualFieldProps) {
  if (Array.isArray(value)) {
    if (value.length === 0) return null;
    return (
      <div className="space-y-1">
        <p
          className="text-[10px] font-medium uppercase tracking-wider"
          style={{ color: "var(--manual-text)", opacity: 0.5 }}
        >
          {label}
        </p>
        <div className="flex flex-wrap gap-1">
          {value.map((v) => (
            <span
              key={v}
              className="rounded-full px-2 py-0.5 text-[11px] font-medium"
              style={{
                backgroundColor: "var(--manual-accent)",
                color: "var(--manual-text)",
              }}
            >
              {translationMap?.[v] ?? v}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (!value || !value.trim()) return null;

  return (
    <div className="space-y-0.5">
      <p
        className="text-[10px] font-medium uppercase tracking-wider"
        style={{ color: "var(--manual-text)", opacity: 0.5 }}
      >
        {label}
      </p>
      <p className="text-sm" style={{ color: "var(--manual-text)" }}>
        {value}
      </p>
    </div>
  );
}
