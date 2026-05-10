import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "../_components/primitives/page-header";
import { Reveal, RevealItem } from "../_components/primitives/reveal";
import { Eyebrow } from "../_components/primitives/eyebrow";
import { stages, formats, decline } from "@/lib/approach-data";

export const metadata: Metadata = {
  title: "Approach — Hydrogen Technologies",
  description:
    "How we engage. Discovery, architecture, build, and handover — the four stages of a Hydrogen Technologies engagement.",
  alternates: { canonical: "/approach" },
  openGraph: {
    title: "Approach — Hydrogen Technologies",
    description:
      "Discovery, architecture, build, and handover — the four stages of a Hydrogen Technologies engagement.",
    url: "/approach",
    type: "website",
  },
};

export default function ApproachPage() {
  return (
    <>
      <PageHeader
        eyebrow="07 / Approach"
        title="How we work."
        intro="An engagement with Hydrogen Technologies has four stages. They are not a methodology; they are the rhythm we have arrived at after the kind of mistakes that are only possible to make once."
        meta={[
          { label: "Stages", value: `${stages.length}` },
          { label: "Typical engagement", value: "9 – 30 months" },
          { label: "Formats", value: `${formats.length}` },
        ]}
      />

      <section>
        <div className="mx-auto w-full max-w-[1400px] px-6 py-24 sm:px-10 md:py-32 lg:px-16">
          <Reveal className="grid grid-cols-12 gap-y-12 md:gap-x-12">
            <div className="col-span-12 md:col-span-4">
              <RevealItem>
                <Eyebrow>Preface</Eyebrow>
              </RevealItem>
              <RevealItem
                as="h2"
                className="mt-8 font-display text-4xl leading-[1.05] tracking-[-0.015em] text-foreground sm:text-5xl md:text-6xl"
              >
                The shape of an engagement.
              </RevealItem>
            </div>
            <div className="col-span-12 max-w-[60ch] space-y-6 text-base leading-relaxed text-muted-strong sm:text-lg md:col-span-7 md:col-start-6">
              <RevealItem as="p">
                The four stages below describe how a typical Hydrogen Technologies
                mandate unfolds. Their relative durations matter more than their
                absolute ones — discovery is short, build is long, handover is
                deliberate. The proportions are not negotiable; the timelines are.
              </RevealItem>
              <RevealItem as="p">
                We share this in detail because the most common reason engagements
                fail is mismatched expectations about how the work will be done.
                If anything below feels wrong for your organisation, the right
                response is not to discount it — it is to look elsewhere.
              </RevealItem>
              <RevealItem as="p">
                We are direct about this because the alternative is to begin work
                that should not have begun.
              </RevealItem>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="mx-auto w-full max-w-[1400px] px-6 py-20 sm:px-10 md:py-28 lg:px-16">
          <Reveal>
            <RevealItem>
              <Eyebrow>Stages</Eyebrow>
            </RevealItem>
            <RevealItem
              as="h2"
              className="mt-8 max-w-[26ch] font-display text-4xl leading-[1.05] tracking-[-0.015em] text-foreground sm:text-5xl md:text-6xl"
            >
              Discovery → Architecture → Build → Handover.
            </RevealItem>
          </Reveal>

          <Reveal as="ol" className="mt-16 divide-y divide-border border-y border-border md:mt-24">
            {stages.map((stage) => (
              <RevealItem
                as="li"
                key={stage.index}
                className="grid grid-cols-12 gap-y-10 py-16 md:gap-x-12 md:py-24"
              >
                <div className="col-span-12 md:col-span-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    {stage.index} · {stage.duration}
                  </p>
                  <h3 className="mt-6 font-display text-4xl leading-[1.05] tracking-[-0.015em] text-foreground sm:text-5xl md:text-[3.5rem]">
                    {stage.name}
                  </h3>
                  <p className="mt-6 max-w-[34ch] font-display text-xl leading-snug text-muted-strong">
                    {stage.oneLiner}
                  </p>
                </div>

                <div className="col-span-12 space-y-12 md:col-span-7 md:col-start-6">
                  <div className="max-w-[60ch] space-y-5 text-base leading-relaxed text-muted-strong sm:text-lg">
                    {stage.body.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      What you receive
                    </p>
                    <ul className="mt-5 space-y-3">
                      {stage.receive.map((item, i) => (
                        <li
                          key={i}
                          className="flex gap-4 text-sm leading-relaxed text-foreground sm:text-base"
                        >
                          <span aria-hidden className="mt-2 block h-px w-6 shrink-0 bg-border-strong" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      What we ask of you
                    </p>
                    <ul className="mt-5 space-y-3">
                      {stage.ask.map((item, i) => (
                        <li
                          key={i}
                          className="flex gap-4 text-sm leading-relaxed text-foreground sm:text-base"
                        >
                          <span aria-hidden className="mt-2 block h-px w-6 shrink-0 bg-border-strong" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <section>
        <div className="mx-auto w-full max-w-[1400px] px-6 py-24 sm:px-10 md:py-32 lg:px-16">
          <Reveal>
            <div className="grid grid-cols-12 gap-y-10 md:gap-x-12">
              <div className="col-span-12 md:col-span-5">
                <RevealItem>
                  <Eyebrow>Engagement formats</Eyebrow>
                </RevealItem>
                <RevealItem
                  as="h2"
                  className="mt-8 font-display text-4xl leading-[1.05] tracking-[-0.015em] text-foreground sm:text-5xl md:text-6xl"
                >
                  Three shapes the work takes.
                </RevealItem>
              </div>
              <div className="col-span-12 md:col-span-6 md:col-start-7">
                <RevealItem
                  as="p"
                  className="max-w-[52ch] text-base leading-relaxed text-muted sm:text-lg md:mt-10"
                >
                  Most of our engagements are embedded studios. The other two
                  formats exist for situations where that shape is not the right
                  answer.
                </RevealItem>
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-16 grid grid-cols-1 gap-px overflow-hidden border border-border bg-border md:mt-24 md:grid-cols-3">
            {formats.map((f) => (
              <RevealItem key={f.code} className="flex h-full flex-col bg-background p-8 md:p-10">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  <span>{f.code}</span>
                  <span>{f.duration}</span>
                </div>
                <h3 className="mt-12 font-display text-4xl leading-tight text-foreground sm:text-5xl">
                  {f.name}
                </h3>
                <p className="mt-6 max-w-[36ch] text-base leading-relaxed text-muted-strong">
                  {f.body}
                </p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="mx-auto w-full max-w-[1400px] px-6 py-20 sm:px-10 md:py-28 lg:px-16">
          <Reveal className="grid grid-cols-12 gap-y-10 md:gap-x-12">
            <div className="col-span-12 md:col-span-4">
              <RevealItem>
                <Eyebrow>The work we decline</Eyebrow>
              </RevealItem>
              <RevealItem
                as="h2"
                className="mt-8 font-display text-4xl leading-[1.05] tracking-[-0.015em] text-foreground sm:text-5xl"
              >
                What we won&apos;t do.
              </RevealItem>
              <RevealItem
                as="p"
                className="mt-6 max-w-[34ch] text-muted"
              >
                A short list, written down so it is referenceable rather than
                rediscovered each time.
              </RevealItem>
            </div>
            <ul className="col-span-12 grid gap-px overflow-hidden border border-border bg-border md:col-span-7 md:col-start-6 md:grid-cols-2">
              {decline.map((d) => (
                <RevealItem
                  as="li"
                  key={d.title}
                  className="bg-surface p-6 md:p-8"
                >
                  <p className="font-display text-xl leading-snug text-foreground sm:text-2xl">
                    {d.title}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-strong">
                    {d.body}
                  </p>
                </RevealItem>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1400px] px-6 py-16 sm:px-10 md:py-24 lg:px-16">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="max-w-[44ch] font-display text-2xl leading-snug text-foreground">
            If the rhythm above resembles the one you are looking for, we should
            speak.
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
