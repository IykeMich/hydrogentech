import type { ReactNode } from "react";
import { Eyebrow } from "./eyebrow";
import { Reveal, RevealItem } from "./reveal";

type PageHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  meta?: { label: string; value: ReactNode }[];
};

export function PageHeader({ eyebrow, title, intro, meta }: PageHeaderProps) {
  return (
    <header className="border-b border-border">
      <div className="mx-auto w-full max-w-[1400px] px-6 pb-16 pt-32 sm:px-10 md:pb-24 md:pt-44 lg:px-16">
        <Reveal>
          <div className="grid grid-cols-12 gap-y-12 md:gap-x-12">
            <div className="col-span-12 md:col-span-9">
              <RevealItem>
                <Eyebrow>{eyebrow}</Eyebrow>
              </RevealItem>
              <RevealItem
                as="h1"
                className="mt-10 font-display text-5xl leading-[0.98] tracking-[-0.018em] text-foreground sm:text-7xl md:text-[7rem]"
              >
                {title}
              </RevealItem>
              {intro ? (
                <RevealItem
                  as="p"
                  className="mt-10 max-w-[60ch] font-display text-xl leading-snug text-muted-strong sm:text-2xl md:text-3xl"
                >
                  {intro}
                </RevealItem>
              ) : null}
            </div>

            {meta && meta.length > 0 ? (
              <aside className="col-span-12 md:col-span-3 md:col-start-10">
                <RevealItem className="space-y-7 border-l border-border pl-6">
                  {meta.map((m) => (
                    <div key={m.label}>
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                        {m.label}
                      </p>
                      <div className="mt-2 text-sm text-foreground">{m.value}</div>
                    </div>
                  ))}
                </RevealItem>
              </aside>
            ) : null}
          </div>
        </Reveal>
      </div>
    </header>
  );
}
