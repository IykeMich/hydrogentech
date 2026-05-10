import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "../_components/primitives/page-header";
import { Reveal, RevealItem } from "../_components/primitives/reveal";
import { Eyebrow } from "../_components/primitives/eyebrow";

export const metadata: Metadata = {
  title: "About — Hydrogen Technologies",
  description:
    "Built by engineers, philosophers, and architects of intelligent systems. About Hydrogen Technologies.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About — Hydrogen Technologies",
    description:
      "A small studio of engineers, philosophers, and architects of intelligent systems.",
    url: "/about",
    type: "website",
  },
};

const principles = [
  {
    index: "I.",
    title: "Restraint is a discipline.",
    body: "The most consequential design decisions are the ones not made — the abstractions not introduced, the cleverness declined, the scope quietly held. Restraint is not absence; it is the result of having considered everything.",
  },
  {
    index: "II.",
    title: "Architecture before invention.",
    body: "We resist the urge to begin with code. The first deliverable on any engagement is a clear picture of the system as it is, not as it is described. Almost always, the work changes once that picture exists.",
  },
  {
    index: "III.",
    title: "Clarity outlasts cleverness.",
    body: "We optimise for the engineer who will read the code in three years, not for the engineer who is writing it today. Cleverness is a debt that compounds quietly. Clarity is a deposit.",
  },
  {
    index: "IV.",
    title: "Build for permanence.",
    body: "We work as if the systems we build are meant to be lived inside for a decade. Sometimes they are not — but the decisions we make under that assumption are almost always better than the ones we make otherwise.",
  },
];

const studios = [
  { city: "Lagos", role: "Studio · Headquarters", lines: ["12 Akin Adesola", "Victoria Island, Lagos"] },
  { city: "London", role: "Studio", lines: ["44 Hatton Garden", "London EC1N 8ER"] },
  { city: "New York", role: "Studio", lines: ["Tribeca", "New York, NY"] },
  { city: "Singapore", role: "Studio", lines: ["Tanjong Pagar", "Singapore"] },
];

const stats = [
  { label: "Founded", value: "2023" },
  { label: "Practices", value: "06" },
  { label: "Systems deployed", value: "47" },
  { label: "Continents", value: "04" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="05 / About"
        title="Built by engineers, philosophers, and architects of intelligent systems."
        intro="Hydrogen Technologies is a small studio. We work with a deliberate number of organisations each year, on problems where the answer is not obvious and the stakes are not theoretical."
        meta={[
          { label: "Founded", value: "2023" },
          { label: "Studios", value: "Lagos · London · New York · Singapore" },
        ]}
      />

      <section>
        <div className="mx-auto w-full max-w-[1400px] px-6 py-24 sm:px-10 md:py-32 lg:px-16">
          <Reveal className="grid grid-cols-12 gap-y-12 md:gap-x-12">
            <div className="col-span-12 md:col-span-4">
              <RevealItem>
                <Eyebrow>The studio</Eyebrow>
              </RevealItem>
              <RevealItem
                as="h2"
                className="mt-8 font-display text-4xl leading-[1.05] tracking-[-0.015em] text-foreground sm:text-5xl md:text-6xl"
              >
                A small number of practitioners, gathered around the work.
              </RevealItem>
            </div>

            <div className="col-span-12 max-w-[60ch] space-y-6 text-base leading-relaxed text-muted-strong sm:text-lg md:col-span-7 md:col-start-6">
              <RevealItem as="p">
                Our practitioners come from research labs, regulated industries,
                and the long arc of enterprise platform engineering. The work
                requires both — taste and discipline, imagination and restraint.
              </RevealItem>
              <RevealItem as="p">
                We do not chase scale. We chase the shape of the right answer,
                and then we engineer it. The studio is structured around
                engagements, not departments. Every member of the practice is
                deeply involved in client work; everyone writes code; everyone
                shows their reasoning.
              </RevealItem>
              <RevealItem as="p">
                We have a stated preference for engagements that last long
                enough to be remembered. We will turn away work that is purely
                tactical, or where the stated problem and the real problem have
                drifted apart and there is no appetite to close the gap.
              </RevealItem>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="mx-auto w-full max-w-[1400px] px-6 py-24 sm:px-10 md:py-32 lg:px-16">
          <Reveal>
            <RevealItem>
              <Eyebrow>Operating principles</Eyebrow>
            </RevealItem>
            <RevealItem
              as="h2"
              className="mt-8 max-w-[20ch] font-display text-4xl leading-[1.05] tracking-[-0.015em] text-foreground sm:text-5xl md:text-6xl"
            >
              Four sentences we work by.
            </RevealItem>
          </Reveal>

          <Reveal as="ul" className="mt-20 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-x-16 md:gap-y-20">
            {principles.map((p) => (
              <RevealItem as="li" key={p.index} className="max-w-[44ch]">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  {p.index}
                </p>
                <h3 className="mt-4 font-display text-3xl leading-tight text-foreground sm:text-4xl">
                  {p.title}
                </h3>
                <p className="mt-5 text-base leading-relaxed text-muted-strong sm:text-lg">
                  {p.body}
                </p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <section>
        <div className="mx-auto w-full max-w-[1400px] px-6 py-24 sm:px-10 md:py-32 lg:px-16">
          <Reveal>
            <div className="grid grid-cols-12 gap-y-10 md:gap-x-12">
              <div className="col-span-12 md:col-span-4">
                <RevealItem>
                  <Eyebrow>Studios</Eyebrow>
                </RevealItem>
                <RevealItem
                  as="h2"
                  className="mt-8 font-display text-4xl leading-[1.05] tracking-[-0.015em] text-foreground sm:text-5xl"
                >
                  Four cities.
                </RevealItem>
                <RevealItem as="p" className="mt-6 max-w-[34ch] text-muted">
                  We work where the work is. Visits are by appointment.
                </RevealItem>
              </div>

              <ul className="col-span-12 grid grid-cols-1 gap-px overflow-hidden border border-border bg-border md:col-span-7 md:col-start-6 md:grid-cols-2">
                {studios.map((s) => (
                  <RevealItem as="li" key={s.city} className="bg-background p-6 md:p-8">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      {s.role}
                    </p>
                    <p className="mt-4 font-display text-3xl text-foreground">{s.city}</p>
                    <ul className="mt-3 space-y-1 text-sm text-muted-strong">
                      {s.lines.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                  </RevealItem>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="mx-auto w-full max-w-[1400px] px-6 py-20 sm:px-10 md:py-28 lg:px-16">
          <Reveal as="ul" className="grid grid-cols-2 gap-y-10 md:grid-cols-4">
            {stats.map((s) => (
              <RevealItem as="li" key={s.label}>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  {s.label}
                </p>
                <p className="mt-3 font-display text-5xl leading-none text-foreground sm:text-6xl">
                  {s.value}
                </p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1400px] px-6 py-16 sm:px-10 md:py-24 lg:px-16">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="max-w-[44ch] font-display text-2xl leading-snug text-foreground">
            We work with a small number of organisations each year.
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
