import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "../_components/primitives/page-header";
import { Reveal, RevealItem } from "../_components/primitives/reveal";
import { instruments } from "@/lib/instruments-data";

export const metadata: Metadata = {
  title: "Instruments — Hydrogen Technologies",
  description:
    "Instruments engineered in the field, offered to a small number of organisations whose problems resemble ours.",
  alternates: { canonical: "/instruments" },
  openGraph: {
    title: "Instruments — Hydrogen Technologies",
    description:
      "Instruments engineered in the field, offered by request.",
    url: "/instruments",
    type: "website",
  },
};

export default function InstrumentsIndex() {
  return (
    <>
      <PageHeader
        eyebrow="04 / Instruments"
        title="Instruments we've built for ourselves."
        intro="Each of these emerged from a real engagement, hardened in the field, and offered to a small number of organisations whose problems resemble ours."
        meta={[
          { label: "Active instruments", value: `${instruments.length}` },
          { label: "Deployment", value: "Self-hosted" },
          { label: "Access", value: "By request" },
        ]}
      />

      <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10 lg:px-16">
        <Reveal className="grid grid-cols-1 gap-px border-x border-b border-border bg-border md:grid-cols-3">
          {instruments.map((p) => (
            <RevealItem key={p.slug} className="bg-background">
              <Link
                href={`/instruments/${p.slug}`}
                className="group flex h-full flex-col p-8 transition-colors md:p-12"
              >
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  <span>{p.code}</span>
                  <span className="flex items-center gap-2">
                    <span className="block h-1.5 w-1.5 rounded-full bg-foreground/70" />
                    {p.status}
                  </span>
                </div>

                <h2 className="mt-12 font-display text-6xl leading-none text-foreground transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:-translate-y-1">
                  {p.name}
                </h2>

                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  {p.version}
                </p>

                <p className="mt-12 text-base leading-tight text-foreground">
                  {p.oneLiner}
                </p>

                <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-muted-strong">
                  {p.longSummary}
                </p>

                <div className="mt-auto pt-12">
                  <span className="group/cta inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground">
                    <span className="relative">
                      Read more
                      <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-foreground transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:origin-left group-hover:scale-x-100" />
                    </span>
                    <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                </div>
              </Link>
            </RevealItem>
          ))}
        </Reveal>

        <div className="flex flex-col items-start justify-between gap-6 py-16 md:flex-row md:items-center md:py-24">
          <p className="max-w-[44ch] font-display text-2xl leading-snug text-foreground">
            Considering one of these for your organisation?
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground"
          >
            <span aria-hidden className="block h-px w-6 bg-border-strong transition-all group-hover:w-10 group-hover:bg-foreground" />
            <span>Request access →</span>
          </Link>
        </div>
      </div>
    </>
  );
}
