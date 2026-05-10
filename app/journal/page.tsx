import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "../_components/primitives/page-header";
import { Reveal, RevealItem } from "../_components/primitives/reveal";
import { essays } from "@/lib/journal-data";

export const metadata: Metadata = {
  title: "Journal — Hydrogen Technologies",
  description:
    "Essays from the studio on systems, architecture, applied AI, and the discipline of engineering well.",
  alternates: {
    canonical: "/journal",
    types: {
      "application/rss+xml": "/journal/rss.xml",
    },
  },
  openGraph: {
    title: "Journal — Hydrogen Technologies",
    description:
      "Essays from the studio on systems, architecture, applied AI, and the discipline of engineering well.",
    url: "/journal",
    type: "website",
  },
};

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export default function JournalIndex() {
  const sorted = [...essays].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  return (
    <>
      <PageHeader
        eyebrow="08 / Journal"
        title="Writing from the studio."
        intro="Essays on the disciplines we work by — systems, architecture, applied AI, and the quiet acts that keep software alive over time."
        meta={[
          { label: "Essays", value: `${essays.length}` },
          { label: "Cadence", value: "Approximately monthly" },
          {
            label: "Subscribe",
            value: (
              <a
                href="/journal/rss.xml"
                className="underline-offset-4 hover:underline"
              >
                RSS
              </a>
            ),
          },
        ]}
      />

      <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10 lg:px-16">
        <Reveal as="ul" className="border-b border-border">
          {sorted.map((essay) => (
            <RevealItem
              as="li"
              key={essay.slug}
              className="border-t border-border"
            >
              <Link
                href={`/journal/${essay.slug}`}
                className="group relative grid grid-cols-12 items-baseline gap-y-6 px-1 py-12 transition-colors md:gap-x-6 md:py-16"
              >
                <span className="col-span-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted md:col-span-1">
                  {essay.index}
                </span>

                <span className="col-span-6 text-right font-mono text-[11px] uppercase tracking-[0.18em] text-muted md:order-last md:col-span-2 md:text-left">
                  <time dateTime={essay.date}>{dateFormatter.format(new Date(essay.date))}</time>
                </span>

                <h2 className="col-span-12 font-display text-3xl leading-tight text-foreground transition-transform duration-700 ease-out-quart md:col-span-3 md:text-4xl md:group-hover:translate-x-2">
                  {essay.title}
                </h2>

                <div className="col-span-12 max-w-[64ch] space-y-3 md:col-span-6">
                  <p className="text-base leading-relaxed text-muted-strong sm:text-lg">
                    {essay.summary}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    {essay.tags.join(" · ")}
                    <span aria-hidden className="px-3 text-border-strong">·</span>
                    {essay.readingTime} min read
                  </p>
                </div>

                <span
                  aria-hidden
                  className="absolute right-1 top-12 hidden font-mono text-[11px] uppercase tracking-[0.18em] text-muted opacity-0 transition-all duration-500 group-hover:opacity-100 md:block"
                >
                  Read →
                </span>
              </Link>
            </RevealItem>
          ))}
        </Reveal>

        <div className="flex flex-col items-start justify-between gap-6 py-16 md:flex-row md:items-center md:py-24">
          <p className="max-w-[44ch] font-display text-2xl leading-snug text-foreground">
            New writing arrives roughly monthly.
          </p>
          <a
            href="/journal/rss.xml"
            className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground"
          >
            <span aria-hidden className="block h-px w-6 bg-border-strong transition-all group-hover:w-10 group-hover:bg-foreground" />
            <span className="relative">
              Follow via RSS
              <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-foreground transition-transform duration-500 ease-out-quart group-hover:origin-left group-hover:scale-x-100" />
            </span>
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
        </div>
      </div>
    </>
  );
}
