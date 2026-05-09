"use client";

import { motion } from "motion/react";
import { useState } from "react";

type FormState = "idle" | "submitting" | "submitted" | "error";

export function IntakeForm() {
  const [state, setState] = useState<FormState>("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "submitting") return;
    setState("submitting");

    try {
      await new Promise((r) => setTimeout(r, 900));
      setState("submitted");
    } catch {
      setState("error");
    }
  };

  if (state === "submitted") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="border border-border p-8 md:p-10"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          Received
        </p>
        <p className="mt-6 font-display text-3xl leading-snug text-foreground sm:text-4xl">
          Thank you. We&apos;ll respond within two working days.
        </p>
        <p className="mt-6 max-w-[52ch] text-muted-strong">
          A member of the studio will read your note in full and reply with the
          shape of the conversation it deserves. If the matter is time-sensitive,
          please write directly to{" "}
          <a className="text-foreground underline-offset-4 hover:underline" href="mailto:studio@hydrogen.technology">
            studio@hydrogen.technology
          </a>
          .
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <Field label="Your name" htmlFor="name">
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          className="block w-full border-b border-border bg-transparent py-3 text-lg text-foreground placeholder:text-muted/60 focus:border-foreground focus:outline-none"
          placeholder="Ada Lovelace"
        />
      </Field>

      <Field label="Email" htmlFor="email">
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          className="block w-full border-b border-border bg-transparent py-3 text-lg text-foreground placeholder:text-muted/60 focus:border-foreground focus:outline-none"
          placeholder="ada@example.com"
        />
      </Field>

      <Field label="Organisation" htmlFor="organisation" optional>
        <input
          id="organisation"
          type="text"
          value={organisation}
          onChange={(e) => setOrganisation(e.target.value)}
          autoComplete="organization"
          className="block w-full border-b border-border bg-transparent py-3 text-lg text-foreground placeholder:text-muted/60 focus:border-foreground focus:outline-none"
          placeholder="Acme Industries"
        />
      </Field>

      <Field label="The shape of your problem" htmlFor="message">
        <textarea
          id="message"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={6}
          className="block w-full resize-none border-b border-border bg-transparent py-3 text-lg leading-relaxed text-foreground placeholder:text-muted/60 focus:border-foreground focus:outline-none"
          placeholder="What you are trying to do, and why it has become difficult."
        />
      </Field>

      <div className="flex flex-col items-start justify-between gap-6 pt-4 md:flex-row md:items-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          We respond within 48 hours.
        </p>
        <button
          type="submit"
          disabled={state === "submitting"}
          className="group relative inline-flex items-center gap-3 border border-foreground bg-foreground px-8 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-background transition-colors hover:bg-transparent hover:text-foreground disabled:cursor-wait disabled:opacity-60"
        >
          <span>{state === "submitting" ? "Sending" : "Send"}</span>
          <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </button>
      </div>

      {state === "error" ? (
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-foreground">
          Something went wrong. Please write to studio@hydrogen.technology directly.
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
  optional,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted"
      >
        <span>{label}</span>
        {optional ? <span>Optional</span> : null}
      </label>
      <div className="mt-3">{children}</div>
    </div>
  );
}
