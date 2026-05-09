import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  bordered?: boolean;
  surface?: boolean;
};

export function Section({
  id,
  children,
  className = "",
  bordered = true,
  surface = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative w-full ${surface ? "bg-surface" : ""} ${
        bordered ? "border-t border-border" : ""
      } ${className}`}
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 py-28 sm:px-10 md:py-36 lg:px-16 lg:py-44">
        {children}
      </div>
    </section>
  );
}
