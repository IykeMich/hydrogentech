import Link from "next/link";
import type { Metadata } from "next";
import { Eyebrow } from "./_components/primitives/eyebrow";
import { Reveal, RevealItem } from "./_components/primitives/reveal";

export const metadata: Metadata = {
  title: "Off the map — Hydrogen Technologies",
  description: "The page you were looking for is not part of this system.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <article className="relative">
      <div className="mx-auto flex min-h-[calc(100svh-3.5rem)] w-full max-w-[1400px] flex-col justify-between px-6 pb-20 pt-32 sm:px-10 md:pb-32 md:pt-44 lg:px-16">
        <Reveal>
          <div className="grid grid-cols-12 gap-y-12 md:gap-x-12">
            <div className="col-span-12 md:col-span-9">
              <RevealItem>
                <Eyebrow>404 / Off the map</Eyebrow>
              </RevealItem>

              <RevealItem
                as="h1"
                className="mt-10 font-display text-6xl leading-[0.98] tracking-[-0.018em] text-foreground sm:text-8xl md:text-[8.5rem]"
              >
                This page is not part of the system.
              </RevealItem>

              <RevealItem
                as="p"
                className="mt-10 max-w-[58ch] font-display text-xl leading-snug text-muted-strong sm:text-2xl md:text-3xl"
              >
                Either it was never written, or it has been retired. Both happen
                in well-kept systems.
              </RevealItem>
            </div>

            <aside className="col-span-12 md:col-span-3 md:col-start-10">
              <RevealItem className="space-y-7 border-l border-border pl-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    Status
                  </p>
                  <p className="mt-2 text-sm text-foreground">404 — Not Found</p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    Suggested
                  </p>
                  <ul className="mt-2 space-y-1 text-sm text-foreground">
                    <li>Return to home</li>
                    <li>Begin a conversation</li>
                  </ul>
                </div>
              </RevealItem>
            </aside>
          </div>
        </Reveal>

        <Reveal className="mt-24 flex flex-col items-start justify-between gap-6 border-t border-border pt-8 md:mt-0 md:flex-row md:items-center md:pt-12">
          <RevealItem>
            <Link
              href="/"
              className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground"
            >
              <span aria-hidden className="transition-transform group-hover:-translate-x-1">←</span>
              <span className="relative">
                Return to the home system
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-foreground transition-transform duration-500 ease-out-quart group-hover:scale-x-100" />
              </span>
            </Link>
          </RevealItem>
          <RevealItem>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-foreground"
            >
              <span aria-hidden className="block h-px w-6 bg-border-strong transition-all group-hover:w-10 group-hover:bg-foreground" />
              <span>Begin a conversation</span>
            </Link>
          </RevealItem>
        </Reveal>
      </div>
    </article>
  );
}
