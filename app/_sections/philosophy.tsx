import { Section } from "../_components/primitives/section";
import { Eyebrow } from "../_components/primitives/eyebrow";
import { Reveal, RevealItem } from "../_components/primitives/reveal";

export function Philosophy() {
  return (
    <Section id="philosophy">
      <Reveal className="grid grid-cols-12 gap-y-16 md:gap-x-12">
        <div className="col-span-12 md:col-span-7">
          <RevealItem>
            <Eyebrow>01 / Philosophy</Eyebrow>
          </RevealItem>

          <RevealItem
            as="h2"
            className="mt-10 font-display text-4xl leading-[1.05] tracking-[-0.015em] text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Complexity is a design problem.
          </RevealItem>

          <div className="mt-12 max-w-[58ch] space-y-7 text-base leading-relaxed text-muted-strong sm:text-lg">
            <RevealItem as="p">
              Most organisations do not suffer from a lack of technology. They suffer
              from systems that grew without composition — accumulations rather than
              architectures. The result is friction that becomes invisible to the
              people inside it, and obvious to anyone trying to move.
            </RevealItem>
            <RevealItem as="p">
              We believe complexity should be approached the way an architect
              approaches a building: with structural intent, deliberate restraint,
              and respect for the people who will inhabit it. Software is no
              different. The systems we build are meant to be lived inside.
            </RevealItem>
            <RevealItem as="p">
              Our work is quiet. We measure ourselves not by the volume of what we
              ship, but by what becomes possible after we leave. A system that
              behaves predictably, that explains itself, that ages well — that is
              the work.
            </RevealItem>
          </div>
        </div>

        <aside className="col-span-12 md:col-span-4 md:col-start-9">
          <RevealItem className="border-l border-border pl-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Operating principles
            </p>
            <ul className="mt-8 space-y-6 font-display text-2xl leading-snug text-foreground">
              <li>
                <span className="block text-[11px] font-sans font-mono uppercase tracking-[0.18em] text-muted">
                  i.
                </span>
                Restraint is a discipline.
              </li>
              <li>
                <span className="block text-[11px] font-sans font-mono uppercase tracking-[0.18em] text-muted">
                  ii.
                </span>
                Architecture before invention.
              </li>
              <li>
                <span className="block text-[11px] font-sans font-mono uppercase tracking-[0.18em] text-muted">
                  iii.
                </span>
                Clarity outlasts cleverness.
              </li>
              <li>
                <span className="block text-[11px] font-sans font-mono uppercase tracking-[0.18em] text-muted">
                  iv.
                </span>
                Build for permanence.
              </li>
            </ul>
          </RevealItem>
        </aside>
      </Reveal>
    </Section>
  );
}
