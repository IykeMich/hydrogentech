import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "../_components/primitives/page-header";
import { Reveal, RevealItem } from "../_components/primitives/reveal";
import { capabilities } from "@/lib/capabilities-data";
import { getWork } from "@/lib/work-data";

export const metadata: Metadata = {
  title: "Capabilities — Hydrogen Technologies",
  description:
    "Six engineering practices composed deliberately. The capabilities of Hydrogen Technologies.",
  alternates: { canonical: "/capabilities" },
  openGraph: {
    title: "Capabilities — Hydrogen Technologies",
    description:
      "Six engineering practices composed deliberately.",
    url: "/capabilities",
    type: "website",
  },
};

export default function CapabilitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="02 / Capabilities"
        title="What we build."
        intro="Six practices, composed deliberately. We rarely engage on a single one — most engagements traverse three or four."
        meta={[
          { label: "Practices", value: `${capabilities.length}` },
          { label: "Engagement length", value: "6–24 months" },
          { label: "Format", value: "Embedded studio" },
        ]}
      />

      <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10 lg:px-16">
        <Reveal as="ul" className="divide-y divide-border border-b border-border">
          {capabilities.map((cap) => {
            const related = cap.relatedWork
              .map((slug) => getWork(slug))
              .filter((w): w is NonNullable<typeof w> => Boolean(w));

            return (
              <RevealItem
                as="li"
                key={cap.slug}
                className="grid grid-cols-12 gap-y-10 py-20 md:gap-x-12 md:py-28"
              >
                <div className="col-span-12 md:col-span-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    {cap.index}
                  </p>
                  <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-[-0.015em] text-foreground sm:text-5xl md:text-[3.5rem]">
                    {cap.title}
                  </h2>
                  <p className="mt-6 max-w-[34ch] font-display text-xl leading-snug text-muted-strong">
                    {cap.oneLiner}
                  </p>
                </div>

                <div className="col-span-12 space-y-12 md:col-span-7 md:col-start-6">
                  <p className="max-w-[60ch] text-base leading-relaxed text-muted-strong sm:text-lg">
                    {cap.longSummary}
                  </p>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      Method
                    </p>
                    <ul className="mt-5 space-y-3">
                      {cap.methodology.map((m, i) => (
                        <li
                          key={i}
                          className="flex gap-4 text-sm leading-relaxed text-foreground sm:text-base"
                        >
                          <span aria-hidden className="mt-2 block h-px w-6 shrink-0 bg-border-strong" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      Typical artefacts
                    </p>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {cap.artefacts.map((a) => (
                        <li
                          key={a}
                          className="rounded-none border border-border bg-surface px-4 py-3 text-sm text-foreground"
                        >
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {related.length > 0 ? (
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                        Related work
                      </p>
                      <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
                        {related.map((w) => (
                          <li key={w.slug}>
                            <Link
                              href={`/work/${w.slug}`}
                              className="group inline-flex items-baseline gap-3"
                            >
                              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                                {w.index}
                              </span>
                              <span className="font-display text-xl text-foreground transition-opacity group-hover:opacity-70">
                                {w.codename}
                              </span>
                              <span aria-hidden className="text-muted transition-transform group-hover:translate-x-0.5">
                                →
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </RevealItem>
            );
          })}
        </Reveal>

        <div className="flex flex-col items-start justify-between gap-6 py-16 md:flex-row md:items-center md:py-24">
          <p className="max-w-[44ch] font-display text-2xl leading-snug text-foreground">
            Tell us the shape of your problem. We&apos;ll reply with the shape of
            the conversation it deserves.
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
