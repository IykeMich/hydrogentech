"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useState } from "react";
import { Section } from "../_components/primitives/section";
import { Eyebrow } from "../_components/primitives/eyebrow";
import { Reveal, RevealItem } from "../_components/primitives/reveal";

const EMAIL = "studio@hydrogen.technology";

export function Contact() {
  return (
    <Section id="contact">
      <Reveal>
        <div className="grid grid-cols-12 gap-y-12 md:gap-x-12">
          <div className="col-span-12 md:col-span-7">
            <RevealItem>
              <Eyebrow>06 / Dialogue</Eyebrow>
            </RevealItem>

            <RevealItem
              as="h2"
              className="mt-10 font-display text-5xl leading-[1.02] tracking-[-0.015em] text-foreground sm:text-6xl md:text-7xl lg:text-[6rem]"
            >
              Begin a conversation.
            </RevealItem>

            <RevealItem
              as="p"
              className="mt-10 max-w-[58ch] text-base leading-relaxed text-muted-strong sm:text-lg"
            >
              We work with a small number of organisations each year. If you
              believe your problem is worth our attention, write to us with the
              shape of the question — we will reply with the shape of the
              conversation it deserves.
            </RevealItem>
          </div>

          <div className="col-span-12 md:col-span-4 md:col-start-9">
            <RevealItem>
              <EmailLink />
            </RevealItem>

            <RevealItem className="mt-10">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground"
              >
                <span aria-hidden className="block h-px w-6 bg-border-strong transition-all group-hover:w-10 group-hover:bg-foreground" />
                <span className="relative">
                  Send a full intake
                  <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-foreground transition-transform duration-500 ease-out-quart group-hover:origin-left group-hover:scale-x-100" />
                </span>
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
              </Link>
            </RevealItem>

            <RevealItem className="mt-12 border-t border-border pt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                Studios
              </p>
              <ul className="mt-4 space-y-1.5 text-sm text-foreground">
                <li>Lagos</li>
                <li>London</li>
                <li>New York</li>
                <li>Singapore</li>
              </ul>
            </RevealItem>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function EmailLink() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="group block w-full text-left"
      aria-label={`Copy email address ${EMAIL}`}
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        Direct
      </p>
      <span className="relative mt-4 block font-display text-2xl leading-snug text-foreground transition-opacity group-hover:opacity-70 sm:text-3xl">
        {EMAIL}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-foreground transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:origin-left group-hover:scale-x-100" />
      </span>
      <span
        aria-live="polite"
        className="mt-3 block font-mono text-[11px] uppercase tracking-[0.18em] text-muted"
      >
        <motion.span
          key={copied ? "copied" : "default"}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block"
        >
          {copied ? "Copied to clipboard" : "Click to copy ↗"}
        </motion.span>
      </span>
    </button>
  );
}
