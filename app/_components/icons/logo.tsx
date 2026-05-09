type LogoProps = {
  className?: string;
  variant?: "mark" | "wordmark";
};

export function Logo({ className = "", variant = "wordmark" }: LogoProps) {
  if (variant === "mark") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Hydrogen Technologies"
      >
        <circle cx="12" cy="12" r="11" stroke="currentColor" strokeWidth="1" />
        <path
          d="M7 7v10M17 7v10M7 12h10"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="square"
        />
      </svg>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2.5 ${className}`}
      aria-label="Hydrogen Technologies"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-4"
        aria-hidden
      >
        <circle cx="12" cy="12" r="11" stroke="currentColor" strokeWidth="1" />
        <path
          d="M7 7v10M17 7v10M7 12h10"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="square"
        />
      </svg>
      <span className="font-mono text-[11px] uppercase tracking-[0.22em]">
        Hydrogen
        <span className="text-muted"> / Technologies</span>
      </span>
    </span>
  );
}
