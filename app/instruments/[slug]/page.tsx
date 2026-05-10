import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "../../_components/primitives/page-header";
import { Reveal, RevealItem } from "../../_components/primitives/reveal";
import { Eyebrow } from "../../_components/primitives/eyebrow";
import { BreadcrumbLD, SoftwareApplicationLD } from "../../_components/seo/json-ld";
import { getAllInstrumentSlugs, getInstrument, instruments } from "@/lib/instruments-data";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllInstrumentSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const inst = getInstrument(slug);
  if (!inst) return { title: "Instrument — Hydrogen Technologies" };
  const path = `/instruments/${slug}`;
  return {
    title: `${inst.name} — Hydrogen Technologies`,
    description: inst.oneLiner,
    alternates: { canonical: path },
    openGraph: {
      title: `${inst.name} — Hydrogen Technologies`,
      description: inst.oneLiner,
      url: path,
      type: "article",
      authors: ["Hydrogen Technologies"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${inst.name} — Hydrogen Technologies`,
      description: inst.oneLiner,
    },
  };
}

export default async function InstrumentPage({ params }: Params) {
  const { slug } = await params;
  const inst = getInstrument(slug);
  if (!inst) notFound();

  const others = instruments.filter((i) => i.slug !== inst.slug);
  const path = `/instruments/${slug}`;

  return (
    <>
      <SoftwareApplicationLD
        name={inst.name}
        description={inst.longSummary}
        path={path}
        version={inst.version}
      />
      <BreadcrumbLD
        items={[
          { name: "Home", path: "/" },
          { name: "Instruments", path: "/instruments" },
          { name: inst.name, path },
        ]}
      />
      <PageHeader
        eyebrow={`${inst.code} / Instrument`}
        title={inst.name}
        intro={inst.longSummary}
        meta={[
          { label: "Status", value: inst.status },
          { label: "Version", value: inst.version },
        ]}
      />

      <div className="mx-auto w-full max-w-[1400px] px-6 py-24 sm:px-10 md:py-32 lg:px-16">
        <Reveal className="space-y-24 md:space-y-32">
          {inst.sections.map((section, idx) => (
            <RevealItem
              as="div"
              key={section.heading}
              className="grid grid-cols-12 gap-y-6 md:gap-x-12"
            >
              <div className="col-span-12 md:col-span-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  {String(idx + 1).padStart(2, "0")} — {section.heading}
                </p>
              </div>
              <div className="col-span-12 max-w-[64ch] space-y-6 md:col-span-8 md:col-start-5">
                {section.body.map((p, i) => (
                  <p
                    key={i}
                    className={
                      i === 0 && idx === 0
                        ? "font-display text-2xl leading-snug text-foreground sm:text-3xl"
                        : "text-base leading-relaxed text-muted-strong sm:text-lg"
                    }
                  >
                    {p}
                  </p>
                ))}
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </div>

      <section className="border-y border-border bg-surface">
        <div className="mx-auto w-full max-w-[1400px] px-6 py-20 sm:px-10 md:py-28 lg:px-16">
          <Reveal className="grid grid-cols-12 gap-y-10 md:gap-x-12">
            <div className="col-span-12 md:col-span-4">
              <RevealItem>
                <Eyebrow>Specification</Eyebrow>
              </RevealItem>
              <RevealItem
                as="h2"
                className="mt-8 font-display text-3xl leading-tight text-foreground sm:text-4xl md:text-5xl"
              >
                Engineered to be inspected.
              </RevealItem>
            </div>
            <ul className="col-span-12 grid grid-cols-1 gap-px overflow-hidden border border-border bg-border md:col-span-7 md:col-start-6 md:grid-cols-2">
              {inst.specs.map((s) => (
                <RevealItem as="li" key={s.label} className="bg-surface p-6 md:p-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    {s.label}
                  </p>
                  <p className="mt-3 font-display text-xl leading-snug text-foreground sm:text-2xl">
                    {s.value}
                  </p>
                </RevealItem>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-[1400px] px-6 py-20 sm:px-10 md:py-28 lg:px-16">
          <Reveal className="grid grid-cols-12 gap-y-10 md:gap-x-12">
            <div className="col-span-12 md:col-span-4">
              <RevealItem>
                <Eyebrow>Other instruments</Eyebrow>
              </RevealItem>
            </div>
            <ul className="col-span-12 grid gap-8 md:col-span-7 md:col-start-6 md:grid-cols-2">
              {others.map((o) => (
                <RevealItem
                  as="li"
                  key={o.slug}
                  className="border border-border bg-background p-6 md:p-8"
                >
                  <Link href={`/instruments/${o.slug}`} className="group block">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      {o.code}
                    </p>
                    <p className="mt-4 font-display text-3xl text-foreground transition-opacity group-hover:opacity-70">
                      {o.name}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-strong">
                      {o.oneLiner}
                    </p>
                  </Link>
                </RevealItem>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1400px] px-6 py-16 sm:px-10 md:py-24 lg:px-16">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <Link
            href="/instruments"
            className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground"
          >
            <span aria-hidden className="transition-transform group-hover:-translate-x-1">←</span>
            <span className="relative">
              All instruments
              <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-foreground transition-transform duration-500 ease-[var(--ease-out-quart)] group-hover:scale-x-100" />
            </span>
          </Link>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-foreground"
          >
            <span aria-hidden className="block h-px w-6 bg-border-strong transition-all group-hover:w-10 group-hover:bg-foreground" />
            <span>Request access</span>
          </Link>
        </div>
      </div>
    </>
  );
}
