import type { ReactNode } from "react";

export function PullQuote({
  children,
  attribution,
}: {
  children: ReactNode;
  attribution?: string;
}) {
  return (
    <figure className="my-16 border-y border-border py-10 sm:my-20 sm:py-14">
      <blockquote className="font-display text-2xl leading-snug text-foreground sm:text-3xl md:text-4xl">
        <span aria-hidden className="mr-2 text-muted">“</span>
        {children}
        <span aria-hidden className="ml-1 text-muted">”</span>
      </blockquote>
      {attribution ? (
        <figcaption className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          — {attribution}
        </figcaption>
      ) : null}
    </figure>
  );
}
