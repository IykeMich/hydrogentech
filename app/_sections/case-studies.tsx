import Link from "next/link";
import { Section } from "../_components/primitives/section";
import { Eyebrow } from "../_components/primitives/eyebrow";
import { Reveal, RevealItem } from "../_components/primitives/reveal";
import { work } from "@/lib/work-data";

export function CaseStudies() {
  return (
    <Section id="work">
      <Reveal>
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-12">
          <div className="col-span-12 md:col-span-5">
            <RevealItem>
              <Eyebrow>03 / Selected Work</Eyebrow>
            </RevealItem>
            <RevealItem
              as="h2"
              className="mt-10 font-display text-4xl leading-[1.05] tracking-[-0.015em] text-foreground sm:text-5xl md:text-6xl"
            >
              A small number of consequential systems.
            </RevealItem>
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <RevealItem
              as="p"
              className="max-w-[52ch] text-base leading-relaxed text-muted sm:text-lg md:mt-10"
            >
              We engage on a handful of mandates each year. The work is long, the
              decisions consequential, and the outcomes typically measured in
              years rather than quarters.
            </RevealItem>
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-20 border-t border-border md:mt-28">
        {work.slice(0, 3).map((entry) => (
          <RevealItem key={entry.slug} className="block border-b border-border">
            <Link
              href={`/work/${entry.slug}`}
              className="group relative grid grid-cols-12 items-center gap-y-4 px-1 py-10 transition-colors md:gap-x-6 md:py-12"
            >
              <span className="col-span-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted md:col-span-1">
                {entry.index}
              </span>

              <span className="col-span-6 text-right font-mono text-[11px] uppercase tracking-[0.18em] text-muted md:order-last md:col-span-1 md:text-left">
                {entry.year}
              </span>

              <h3 className="col-span-12 font-display text-3xl leading-tight text-foreground transition-transform duration-700 ease-out-quart md:col-span-3 md:text-[2.4rem] md:group-hover:translate-x-2">
                {entry.codename}
              </h3>

              <p className="col-span-12 max-w-[60ch] text-sm leading-relaxed text-muted-strong md:col-span-6 md:text-base">
                {entry.summary}
              </p>

              <span
                aria-hidden
                className="absolute right-1 top-1/2 hidden -translate-y-1/2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 md:block"
              >
                Read →
              </span>
            </Link>
          </RevealItem>
        ))}
      </Reveal>

      <div className="mt-12 flex flex-col items-start justify-between gap-6 md:mt-16 md:flex-row md:items-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          {work.length} engagements on the public record
        </p>
        <Link
          href="/work"
          className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground"
        >
          <span aria-hidden className="block h-px w-6 bg-border-strong transition-all group-hover:w-10 group-hover:bg-foreground" />
          <span className="relative">
            View all selected work
            <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-foreground transition-transform duration-500 ease-out-quart group-hover:origin-left group-hover:scale-x-100" />
          </span>
          <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
        </Link>
      </div>
    </Section>
  );
}
