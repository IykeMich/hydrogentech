import type { ReactNode } from "react";

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted ${className}`}
    >
      <span aria-hidden className="block h-px w-6 bg-border-strong" />
      {children}
    </span>
  );
}
