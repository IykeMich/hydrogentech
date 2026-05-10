import Link from "next/link";
import type { ReactNode } from "react";
import { Eyebrow } from "../primitives/eyebrow";
import type { Essay } from "@/lib/journal-data";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export function EssayLayout({
  meta,
  prev,
  next,
  children,
}: {
  meta: Essay;
  prev?: Essay;
  next?: Essay;
  children: ReactNode;
}) {
  const tag = meta.tags[0]?.toUpperCase() ?? "JOURNAL";
  const dateLabel = dateFormatter.format(new Date(meta.date));

  return (
    <article>
      <header className="border-b border-border">
        <div className="mx-auto w-full max-w-[1400px] px-6 pb-14 pt-32 sm:px-10 md:pb-20 md:pt-44 lg:px-16">
          <div className="mx-auto max-w-[64ch]">
            <div className="flex flex-wrap items-center justify-between gap-y-4">
              <Eyebrow>
                {meta.index} / {tag}
              </Eyebrow>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                <time dateTime={meta.date}>{dateLabel}</time>
                <span aria-hidden className="px-3 text-border-strong">·</span>
                <span>{meta.readingTime} min read</span>
              </span>
            </div>

            <h1 className="mt-10 font-display text-5xl leading-[0.98] tracking-[-0.018em] text-foreground sm:text-6xl md:text-7xl">
              {meta.title}
            </h1>

            <p className="mt-8 font-display text-xl leading-snug text-muted-strong sm:text-2xl">
              {meta.summary}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-y-4 border-t border-border pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                By {meta.author}
              </p>
              <ul className="flex flex-wrap gap-2">
                {meta.tags.map((t) => (
                  <li
                    key={t}
                    className="border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1400px] px-6 py-16 sm:px-10 md:py-24 lg:px-16">
        <div className="prose-essay mx-auto max-w-[64ch]">{children}</div>
      </div>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto w-full max-w-[1400px] px-6 py-16 sm:px-10 md:py-24 lg:px-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            {prev ? (
              <Link href={`/journal/${prev.slug}`} className="group block">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  ← Previous · {prev.index}
                </p>
                <p className="mt-3 font-display text-2xl leading-snug text-foreground transition-opacity group-hover:opacity-70 sm:text-3xl">
                  {prev.title}
                </p>
              </Link>
            ) : (
              <span aria-hidden />
            )}

            {next ? (
              <Link href={`/journal/${next.slug}`} className="group block md:text-right">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  Next · {next.index} →
                </p>
                <p className="mt-3 font-display text-2xl leading-snug text-foreground transition-opacity group-hover:opacity-70 sm:text-3xl">
                  {next.title}
                </p>
              </Link>
            ) : (
              <span aria-hidden />
            )}
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-border pt-8 md:flex-row md:items-center">
            <Link
              href="/journal"
              className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground"
            >
              <span aria-hidden className="transition-transform group-hover:-translate-x-1">←</span>
              <span className="relative">
                Return to the journal
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-foreground transition-transform duration-500 ease-out-quart group-hover:scale-x-100" />
              </span>
            </Link>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-foreground"
            >
              <span aria-hidden className="block h-px w-6 bg-border-strong transition-all group-hover:w-10 group-hover:bg-foreground" />
              <span>Begin a conversation</span>
            </Link>
          </div>
        </div>
      </footer>
    </article>
  );
}
