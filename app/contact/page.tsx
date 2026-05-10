import type { Metadata } from "next";
import { PageHeader } from "../_components/primitives/page-header";
import { Reveal, RevealItem } from "../_components/primitives/reveal";
import { Eyebrow } from "../_components/primitives/eyebrow";
import { IntakeForm } from "./_components/intake-form";

export const metadata: Metadata = {
  title: "Contact — Hydrogen Technologies",
  description:
    "We work with a small number of organisations each year. Begin a conversation with Hydrogen Technologies.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact — Hydrogen Technologies",
    description:
      "Begin a conversation with Hydrogen Technologies.",
    url: "/contact",
    type: "website",
  },
};

const studios = [
  { city: "Lagos", role: "Headquarters" },
  { city: "London", role: "Studio" },
  { city: "New York", role: "Studio" },
  { city: "Singapore", role: "Studio" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="06 / Dialogue"
        title="Begin a conversation."
        intro="We work with a small number of organisations each year. If you believe your problem is worth our attention, write to us with the shape of the question — we will reply with the shape of the conversation it deserves."
        meta={[
          { label: "Direct", value: <a className="hover:underline" href="mailto:studio@hydrogen.technology">studio@hydrogen.technology</a> },
          { label: "Response", value: "Within 48 hours" },
        ]}
      />

      <section>
        <div className="mx-auto w-full max-w-[1400px] px-6 py-24 sm:px-10 md:py-32 lg:px-16">
          <Reveal className="grid grid-cols-12 gap-y-16 md:gap-x-12">
            <div className="col-span-12 md:col-span-5">
              <RevealItem>
                <Eyebrow>Intake</Eyebrow>
              </RevealItem>
              <RevealItem
                as="h2"
                className="mt-8 font-display text-4xl leading-[1.05] tracking-[-0.015em] text-foreground sm:text-5xl"
              >
                A few sentences are enough.
              </RevealItem>
              <RevealItem
                as="p"
                className="mt-8 max-w-[40ch] text-base leading-relaxed text-muted-strong sm:text-lg"
              >
                You do not need a finished brief. Tell us what you are trying to
                do, and where it has become difficult. The conversation will
                travel from there.
              </RevealItem>

              <RevealItem className="mt-12 space-y-6 border-t border-border pt-10">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    What we read for
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-foreground">
                    <li>— A real problem with named stakeholders.</li>
                    <li>— Stakes that justify deliberate work.</li>
                    <li>— An appetite for honest answers.</li>
                  </ul>
                </div>
              </RevealItem>
            </div>

            <div className="col-span-12 md:col-span-6 md:col-start-7">
              <IntakeForm />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="mx-auto w-full max-w-[1400px] px-6 py-20 sm:px-10 md:py-28 lg:px-16">
          <Reveal>
            <RevealItem>
              <Eyebrow>Studios</Eyebrow>
            </RevealItem>
            <ul className="mt-12 grid grid-cols-2 gap-y-10 md:grid-cols-4">
              {studios.map((s) => (
                <RevealItem as="li" key={s.city}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    {s.role}
                  </p>
                  <p className="mt-3 font-display text-3xl text-foreground sm:text-4xl">
                    {s.city}
                  </p>
                </RevealItem>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
