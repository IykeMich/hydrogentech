import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "../_components/primitives/page-header";
import { Reveal, RevealItem } from "../_components/primitives/reveal";
import { work } from "@/lib/work-data";

export const metadata: Metadata = {
  title: "Selected Work — Hydrogen Technologies",
  description:
    "A small number of consequential systems, engineered for the long arc. Selected case studies from Hydrogen Technologies.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Selected Work — Hydrogen Technologies",
    description:
      "Selected case studies from Hydrogen Technologies.",
    url: "/work",
    type: "website",
  },
};

export default function WorkIndex() {
  const sectors = Array.from(new Set(work.map((w) => w.sector)));

  return (
    <>
      <PageHeader
        eyebrow="03 / Selected Work"
        title="A small number of consequential systems."
        intro="We engage on a handful of mandates each year. The work is long, the decisions consequential, and the outcomes typically measured in years rather than quarters."
        meta={[
          { label: "Active engagements", value: `${work.length}` },
          { label: "Sectors", value: sectors.join(" · ") },
          { label: "Earliest", value: "2024" },
        ]}
      />

      <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10 lg:px-16">
        <Reveal as="ul" className="border-b border-border">
          {work.map((entry) => (
            <RevealItem key={entry.slug} as="li" className="border-t border-border">
              <Link
                href={`/work/${entry.slug}`}
                className="group relative grid grid-cols-12 items-baseline gap-y-6 px-1 py-12 transition-colors md:gap-x-6 md:py-16"
              >
                <span className="col-span-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted md:col-span-1">
                  {entry.index}
                </span>

                <span className="col-span-6 text-right font-mono text-[11px] uppercase tracking-[0.18em] text-muted md:order-last md:col-span-2 md:text-left">
                  {entry.year}
                </span>

                <h2 className="col-span-12 font-display text-4xl leading-tight text-foreground transition-transform duration-700 ease-[var(--ease-out-quart)] md:col-span-3 md:text-5xl md:group-hover:translate-x-2">
                  {entry.codename}
                </h2>

                <div className="col-span-12 max-w-[64ch] space-y-3 md:col-span-6">
                  <p className="text-base leading-relaxed text-muted-strong sm:text-lg">
                    {entry.summary}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    {entry.sector} · {entry.role.join(" · ")}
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
          <p className="max-w-[40ch] font-display text-2xl leading-snug text-foreground">
            Considering an engagement?
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground"
          >
            <span aria-hidden className="block h-px w-6 bg-border-strong transition-all group-hover:w-10 group-hover:bg-foreground" />
            <span>Begin a conversation →</span>
          </Link>
        </div>
      </div>
    </>
  );
}
