import Link from "next/link";
import { Section } from "../_components/primitives/section";
import { Eyebrow } from "../_components/primitives/eyebrow";
import { Reveal, RevealItem } from "../_components/primitives/reveal";

const stats = [
  { label: "Founded", value: "2026" },
  { label: "Practices", value: "06" },
  { label: "Systems deployed", value: "47" },
  { label: "Continents", value: "04" },
];

export function About() {
  return (
    <Section id="about">
      <Reveal>
        <div className="grid grid-cols-12 gap-y-16 md:gap-x-12">
          <div className="col-span-12 md:col-span-7">
            <RevealItem>
              <Eyebrow>05 / About</Eyebrow>
            </RevealItem>
            <RevealItem
              as="h2"
              className="mt-10 font-display text-4xl leading-[1.05] tracking-[-0.015em] text-foreground sm:text-5xl md:text-6xl lg:text-[5rem]"
            >
              Built by engineers, philosophers, and architects of intelligent
              systems.
            </RevealItem>
          </div>

          <div className="col-span-12 md:col-span-4 md:col-start-9">
            <div className="space-y-7 text-base leading-relaxed text-muted-strong sm:text-lg">
              <RevealItem as="p">
                Hydrogen Technologies is a small studio. We work with a deliberate
                number of organisations each year, on problems where the answer is
                not obvious and the stakes are not theoretical.
              </RevealItem>
              <RevealItem as="p">
                Our practitioners come from research labs, regulated industries,
                and the long arc of enterprise platform engineering. The work
                requires both — taste and discipline, imagination and restraint.
              </RevealItem>
              <RevealItem as="p">
                We do not chase scale. We chase the shape of the right answer,
                and then we engineer it.
              </RevealItem>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-24 grid grid-cols-2 gap-y-10 border-t border-border pt-12 md:mt-32 md:grid-cols-4">
        {stats.map((s) => (
          <RevealItem key={s.label}>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              {s.label}
            </p>
            <p className="mt-3 font-display text-5xl leading-none text-foreground sm:text-6xl">
              {s.value}
            </p>
          </RevealItem>
        ))}
      </Reveal>

      <div className="mt-16 flex flex-col items-start justify-between gap-6 md:mt-20 md:flex-row md:items-center">
        <p className="max-w-[40ch] font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          Four studios · operating principles · the practitioners behind the work
        </p>
        <Link
          href="/about"
          className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground"
        >
          <span aria-hidden className="block h-px w-6 bg-border-strong transition-all group-hover:w-10 group-hover:bg-foreground" />
          <span className="relative">
            More about the studio
            <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-foreground transition-transform duration-500 ease-out-quart group-hover:origin-left group-hover:scale-x-100" />
          </span>
          <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
        </Link>
      </div>
    </Section>
  );
}
