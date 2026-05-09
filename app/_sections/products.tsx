import Link from "next/link";
import { Section } from "../_components/primitives/section";
import { Eyebrow } from "../_components/primitives/eyebrow";
import { Reveal, RevealItem } from "../_components/primitives/reveal";
import { instruments } from "@/lib/instruments-data";

export function Products() {
  return (
    <Section id="instruments" surface bordered>
      <Reveal>
        <div className="grid grid-cols-12 gap-y-12 md:gap-x-12">
          <div className="col-span-12 md:col-span-5">
            <RevealItem>
              <Eyebrow>04 / Instruments</Eyebrow>
            </RevealItem>
            <RevealItem
              as="h2"
              className="mt-10 font-display text-4xl leading-[1.05] tracking-[-0.015em] text-foreground sm:text-5xl md:text-6xl"
            >
              Instruments we&apos;ve built for ourselves.
            </RevealItem>
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <RevealItem
              as="p"
              className="max-w-[52ch] text-base leading-relaxed text-muted sm:text-lg md:mt-10"
            >
              Each of these emerged from a real engagement, hardened in the field,
              and offered to a small number of organisations whose problems
              resemble ours.
            </RevealItem>
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-20 grid grid-cols-1 gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
        {instruments.map((p) => (
          <RevealItem key={p.slug} className="bg-surface">
            <Link
              href={`/instruments/${p.slug}`}
              className="group flex h-full flex-col p-8 md:p-10"
            >
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                <span>{p.code}</span>
                <span className="flex items-center gap-2">
                  <span className="block h-1.5 w-1.5 rounded-full bg-foreground/70" />
                  {p.status}
                </span>
              </div>

              <h3 className="mt-10 font-display text-5xl leading-none text-foreground transition-transform duration-700 ease-out-quart group-hover:-translate-y-0.5">
                {p.name}
              </h3>

              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                {p.version}
              </p>

              <p className="mt-10 text-base leading-tight text-foreground">
                {p.oneLiner}
              </p>

              <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-muted-strong">
                {p.longSummary}
              </p>

              <div className="mt-auto pt-12">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground">
                  <span className="relative">
                    Read more
                    <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-foreground transition-transform duration-700 ease-out-quart group-hover:origin-left group-hover:scale-x-100" />
                  </span>
                  <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
                </span>
              </div>
            </Link>
          </RevealItem>
        ))}
      </Reveal>

      <div className="mt-12 flex flex-col items-start justify-between gap-6 md:mt-16 md:flex-row md:items-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          {instruments.length} instruments · self-hosted · access by request
        </p>
        <Link
          href="/instruments"
          className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground"
        >
          <span aria-hidden className="block h-px w-6 bg-border-strong transition-all group-hover:w-10 group-hover:bg-foreground" />
          <span className="relative">
            See all instruments
            <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-foreground transition-transform duration-500 ease-out-quart group-hover:origin-left group-hover:scale-x-100" />
          </span>
          <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
        </Link>
      </div>
    </Section>
  );
}
