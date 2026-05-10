"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { AmbientGrid } from "../_components/canvas/ambient-grid";

const headlineLines = [
  ["We", "engineer", "systems"],
  ["that", "think."],
];

export function Hero() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const gridY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const gridOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40"
    >
      <motion.div
        aria-hidden
        style={reduced ? undefined : { y: gridY, opacity: gridOpacity }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <GridField />
        {reduced ? null : <AmbientGrid />}
      </motion.div>

      <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-12 items-end gap-y-16">
          <div className="col-span-12 md:col-span-9">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mb-10 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted"
            >
              <span aria-hidden className="block h-px w-8 bg-border-strong" />
              <span>Hydrogen Technologies</span>
              <span aria-hidden className="text-border-strong">/</span>
              <span>Est. MMXXVI</span>
            </motion.div>

            <h1 className="font-display text-[14vw] leading-[0.95] tracking-[-0.02em] text-foreground sm:text-[11vw] md:text-[8.5vw] lg:text-[7.5rem] xl:text-[8.5rem]">
              {headlineLines.map((line, lineIdx) => (
                <span key={lineIdx} className="block overflow-hidden">
                  <span className="block">
                    {line.map((word, wordIdx) => {
                      const idx =
                        headlineLines
                          .slice(0, lineIdx)
                          .reduce((acc, l) => acc + l.length, 0) + wordIdx;
                      const isLast = lineIdx === headlineLines.length - 1 && wordIdx === line.length - 1;
                      return (
                        <motion.span
                          key={`${lineIdx}-${wordIdx}`}
                          className="inline-block pr-[0.18em] last:pr-0"
                          initial={{ y: "100%", opacity: 0 }}
                          animate={{ y: "0%", opacity: 1 }}
                          transition={{
                            duration: 1.1,
                            ease: [0.16, 1, 0.3, 1],
                            delay: 0.25 + idx * 0.08,
                          }}
                        >
                          {word === "think." ? (
                            <span className="italic text-muted-strong">think.</span>
                          ) : (
                            word
                          )}
                          {isLast ? null : null}
                        </motion.span>
                      );
                    })}
                  </span>
                </span>
              ))}
            </h1>
          </div>

          <div className="col-span-12 md:col-span-7 md:col-start-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.05 }}
              className="max-w-[52ch] text-base leading-relaxed text-muted sm:text-lg"
            >
              An engineering practice for organisations operating at the edges of
              complexity. We build software, applied AI, cloud infrastructure, and
              the architecture of intelligent operations — quietly, deliberately,
              and to last.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.2 }}
              className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4 font-mono text-[12px] uppercase tracking-[0.18em]"
            >
              <Link
                href="/work"
                className="group relative inline-flex items-center gap-2 text-foreground"
              >
                <span>View selected work</span>
                <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                <span className="absolute -bottom-1.5 left-0 h-px w-full origin-right scale-x-0 bg-foreground transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:origin-left group-hover:scale-x-100" />
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 text-muted transition-colors hover:text-foreground"
              >
                <span aria-hidden className="block h-px w-6 bg-border-strong transition-all group-hover:w-10 group-hover:bg-foreground" />
                <span>Begin a conversation</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-6 right-6 hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted md:flex md:bottom-10 md:right-16"
      >
        <span>Scroll</span>
        <motion.span
          aria-hidden
          className="block h-6 w-px bg-border-strong"
          animate={{ scaleY: [0.4, 1, 0.4], originY: 0 }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}

function GridField() {
  return (
    <svg
      className="absolute inset-0 h-full w-full text-foreground/[0.045] dark:text-foreground/[0.06]"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id="hero-grid" width="80" height="80" patternUnits="userSpaceOnUse">
          <path d="M 80 0 L 0 0 0 80" fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
        <pattern id="hero-grid-fine" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
        </pattern>
        <radialGradient id="hero-fade" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="hero-mask">
          <rect width="100%" height="100%" fill="url(#hero-fade)" />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill="url(#hero-grid-fine)" mask="url(#hero-mask)" />
      <rect width="100%" height="100%" fill="url(#hero-grid)" mask="url(#hero-mask)" />
    </svg>
  );
}
