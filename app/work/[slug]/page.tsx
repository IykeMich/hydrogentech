import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Eyebrow } from "../../_components/primitives/eyebrow";
import { Reveal, RevealItem } from "../../_components/primitives/reveal";
import { ArticleLD, BreadcrumbLD } from "../../_components/seo/json-ld";
import { getAllWorkSlugs, getWork } from "@/lib/work-data";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllWorkSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const entry = getWork(slug);
  if (!entry) return { title: "Work — Hydrogen Technologies" };
  const path = `/work/${slug}`;
  const year = entry.year.match(/\d{4}/)?.[0];
  return {
    title: `${entry.codename} — Hydrogen Technologies`,
    description: entry.summary,
    alternates: { canonical: path },
    openGraph: {
      title: `${entry.codename} — Hydrogen Technologies`,
      description: entry.summary,
      url: path,
      type: "article",
      publishedTime: year ? `${year}-01-01T00:00:00.000Z` : undefined,
      authors: ["Hydrogen Technologies"],
      section: entry.sector,
    },
    twitter: {
      card: "summary_large_image",
      title: `${entry.codename} — Hydrogen Technologies`,
      description: entry.summary,
    },
  };
}

export default async function WorkPage({ params }: Params) {
  const { slug } = await params;
  const entry = getWork(slug);
  if (!entry) notFound();

  const path = `/work/${slug}`;

  return (
    <article className="relative">
      <ArticleLD
        headline={`${entry.codename} — ${entry.summary}`}
        description={entry.longSummary}
        path={path}
        publishedYear={entry.year}
      />
      <BreadcrumbLD
        items={[
          { name: "Home", path: "/" },
          { name: "Selected Work", path: "/work" },
          { name: entry.codename, path },
        ]}
      />
      <header className="border-b border-border">
        <div className="mx-auto w-full max-w-[1400px] px-6 pb-16 pt-32 sm:px-10 md:pb-24 md:pt-44 lg:px-16">
          <Reveal>
            <div className="grid grid-cols-12 gap-y-10 md:gap-x-12">
              <div className="col-span-12 md:col-span-8">
                <RevealItem>
                  <Eyebrow>
                    {entry.index} / {entry.sector}
                  </Eyebrow>
                </RevealItem>

                <RevealItem
                  as="h1"
                  className="mt-10 font-display text-5xl leading-[0.98] tracking-[-0.018em] text-foreground sm:text-7xl md:text-[7rem]"
                >
                  {entry.codename}
                </RevealItem>

                <RevealItem
                  as="p"
                  className="mt-8 max-w-[60ch] font-display text-2xl leading-snug text-muted-strong sm:text-3xl"
                >
                  {entry.longSummary}
                </RevealItem>
              </div>

              <aside className="col-span-12 md:col-span-3 md:col-start-10">
                <RevealItem className="space-y-8 border-l border-border pl-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      Client
                    </p>
                    <p className="mt-2 text-sm text-foreground">{entry.client}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      Year
                    </p>
                    <p className="mt-2 text-sm text-foreground">{entry.year}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      Role
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-foreground">
                      {entry.role.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                </RevealItem>
              </aside>
            </div>
          </Reveal>
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1400px] px-6 py-24 sm:px-10 md:py-32 lg:px-16">
        <Reveal className="space-y-24 md:space-y-32">
          {entry.sections.map((section, idx) => (
            <RevealItem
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
                <Eyebrow>Outcomes</Eyebrow>
              </RevealItem>
              <RevealItem
                as="h2"
                className="mt-8 font-display text-3xl leading-tight text-foreground sm:text-4xl md:text-5xl"
              >
                Measured, not asserted.
              </RevealItem>
            </div>
            <ul className="col-span-12 grid grid-cols-1 gap-px overflow-hidden border border-border bg-border md:col-span-7 md:col-start-6 md:grid-cols-3">
              {entry.outcomes.map((o) => (
                <RevealItem
                  as="li"
                  key={o.label}
                  className="bg-surface p-8"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    {o.label}
                  </p>
                  <p className="mt-6 font-display text-4xl leading-none text-foreground sm:text-5xl">
                    {o.value}
                  </p>
                </RevealItem>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1400px] px-6 py-16 sm:px-10 md:py-24 lg:px-16">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <Link
            href="/#work"
            className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground"
          >
            <span aria-hidden className="transition-transform group-hover:-translate-x-1">
              ←
            </span>
            <span className="relative">
              Return to selected work
              <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-foreground transition-transform duration-500 ease-[var(--ease-out-quart)] group-hover:scale-x-100" />
            </span>
          </Link>
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-foreground"
          >
            <span aria-hidden className="block h-px w-6 bg-border-strong transition-all group-hover:w-10 group-hover:bg-foreground" />
            <span>Begin a conversation</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
