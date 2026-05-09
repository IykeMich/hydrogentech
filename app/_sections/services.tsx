"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Section } from "../_components/primitives/section";
import { Eyebrow } from "../_components/primitives/eyebrow";
import { Reveal, RevealItem } from "../_components/primitives/reveal";

const capabilities = [
  {
    index: "C-01",
    title: "Intelligent Software Systems",
    detail:
      "Bespoke product engineering for systems with high integrity demands — financial, regulatory, operational. Designed to behave correctly under stress.",
  },
  {
    index: "C-02",
    title: "Applied AI & Inference Engineering",
    detail:
      "Production-grade language and reasoning systems. Retrieval architectures, agentic pipelines, evaluation infrastructure — built to be observed, not trusted blindly.",
  },
  {
    index: "C-03",
    title: "Enterprise Architecture",
    detail:
      "Untangling and re-composing complex internal estates. We design systems where domains, contracts, and ownership are legible — to humans and to machines.",
  },
  {
    index: "C-04",
    title: "Cloud Infrastructure & Platforms",
    detail:
      "Internal platforms that give engineering teams leverage. Provisioning, observability, deployment, governance — coherent, not bolted together.",
  },
  {
    index: "C-05",
    title: "Automation & Operational Systems",
    detail:
      "The connective tissue between teams, software, and the real world. Workflow engines, control planes, and machine-assisted operations.",
  },
  {
    index: "C-06",
    title: "Data Systems & Pipelines",
    detail:
      "Data infrastructure designed to be trusted. Lineage, quality, and semantic clarity treated as first-class concerns — not as afterthoughts.",
  },
];

export function Services() {
  return (
    <Section id="capabilities" surface bordered>
      <Reveal>
        <div className="grid grid-cols-12 gap-y-12 md:gap-x-12">
          <div className="col-span-12 md:col-span-4">
            <RevealItem>
              <Eyebrow>02 / Capabilities</Eyebrow>
            </RevealItem>
            <RevealItem
              as="h2"
              className="mt-10 font-display text-4xl leading-[1.05] tracking-[-0.015em] text-foreground sm:text-5xl md:text-6xl"
            >
              What we build.
            </RevealItem>
            <RevealItem
              as="p"
              className="mt-8 max-w-[40ch] text-base leading-relaxed text-muted"
            >
              Six practices, composed deliberately. We rarely engage on a single
              one — most engagements traverse three or four.
            </RevealItem>
          </div>

          <ul className="col-span-12 md:col-span-8">
            {capabilities.map((cap, idx) => (
              <RevealItem
                as="li"
                key={cap.index}
                className={idx === 0 ? "border-y border-border" : "border-b border-border"}
              >
                <CapabilityRow {...cap} />
              </RevealItem>
            ))}
          </ul>

          <div className="col-span-12 md:col-span-8 md:col-start-5">
            <Link
              href="/capabilities"
              className="group mt-12 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground"
            >
              <span aria-hidden className="block h-px w-6 bg-border-strong transition-all group-hover:w-10 group-hover:bg-foreground" />
              <span className="relative">
                Read the full capabilities
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-foreground transition-transform duration-500 ease-[var(--ease-out-quart)] group-hover:origin-left group-hover:scale-x-100" />
              </span>
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
            </Link>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function CapabilityRow({
  index,
  title,
  detail,
}: {
  index: string;
  title: string;
  detail: string;
}) {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);

  return (
    <div
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      tabIndex={0}
      className="group relative grid grid-cols-12 items-baseline gap-x-6 px-2 py-7 outline-none transition-colors focus-visible:bg-background"
    >
      <span className="col-span-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-foreground sm:col-span-2">
        {index}
      </span>
      <span className="col-span-10 font-display text-[1.7rem] leading-tight text-foreground transition-transform duration-700 ease-[var(--ease-out-quart)] sm:text-3xl md:text-[2.4rem] md:group-hover:translate-x-2">
        {title}
      </span>

      <motion.div
        initial={false}
        animate={
          reduced
            ? { height: "auto", opacity: 1 }
            : { height: open ? "auto" : 0, opacity: open ? 1 : 0 }
        }
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="col-span-12 col-start-1 overflow-hidden sm:col-span-10 sm:col-start-3"
      >
        <p className="pt-4 text-sm leading-relaxed text-muted-strong sm:text-base">
          {detail}
        </p>
      </motion.div>

      <span
        aria-hidden
        className="absolute right-2 top-1/2 -translate-y-1/2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      >
        ↘
      </span>
    </div>
  );
}
