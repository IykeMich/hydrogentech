import Link from "next/link";
import { Logo } from "../icons/logo";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative border-t border-border">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-20 sm:px-10 lg:px-16">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-6 max-w-md font-display text-2xl leading-snug text-foreground">
              Engineering intelligent systems for organisations operating at the
              edges of complexity.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Practice
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-foreground">
              <li>
                <Link href="/capabilities" className="transition-opacity hover:opacity-60">
                  Capabilities
                </Link>
              </li>
              <li>
                <Link href="/approach" className="transition-opacity hover:opacity-60">
                  Approach
                </Link>
              </li>
              <li>
                <Link href="/work" className="transition-opacity hover:opacity-60">
                  Selected work
                </Link>
              </li>
              <li>
                <Link href="/instruments" className="transition-opacity hover:opacity-60">
                  Instruments
                </Link>
              </li>
              <li>
                <Link href="/journal" className="transition-opacity hover:opacity-60">
                  Journal
                </Link>
              </li>
              <li>
                <a href="/journal/rss.xml" className="transition-opacity hover:opacity-60">
                  RSS
                </a>
              </li>
              <li>
                <Link href="/about" className="transition-opacity hover:opacity-60">
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Dialogue
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-foreground">
              <li>
                <a href="mailto:studio@hydrogen.technology" className="transition-opacity hover:opacity-60">
                  studio@hydrogen.technology
                </a>
              </li>
              <li className="text-muted">Lagos · London · New York · Singapore</li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-muted md:flex-row md:items-center">
          <span>
            © {year} Hydrogen Technologies — All systems calmly engineered.
          </span>
          <span>v.01 / built for permanence</span>
        </div>
      </div>
    </footer>
  );
}
