"use client";

import { motion } from "motion/react";
import { useState } from "react";

type FormState = "idle" | "submitting" | "submitted" | "error";
type FieldName = "name" | "email" | "organisation" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clientValidate(values: {
  name: string;
  email: string;
  organisation: string;
  message: string;
}): FieldErrors {
  const errors: FieldErrors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  else if (values.name.length > 200) errors.name = "Name is too long.";

  if (!values.email.trim()) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = "That doesn't look like a valid email.";

  if (values.organisation.length > 200) errors.organisation = "Organisation name is too long.";

  if (values.message.trim().length < 10) errors.message = "A few more words, please — at least ten characters.";
  else if (values.message.length > 5000) errors.message = "That's longer than 5,000 characters.";

  return errors;
}

export function IntakeForm() {
  const [state, setState] = useState<FormState>("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [generalError, setGeneralError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "submitting") return;

    const formEl = e.currentTarget;
    const formData = new FormData(formEl);
    const honeypot = String(formData.get("company_url") || "");

    const values = { name, email, organisation, message };
    const clientErrors = clientValidate(values);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setState("idle");
      return;
    }

    setErrors({});
    setGeneralError(null);
    setState("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, company_url: honeypot }),
      });

      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        errors?: FieldErrors;
        error?: string;
      };

      if (res.ok && json.ok) {
        setState("submitted");
        return;
      }

      if (res.status === 400 && json.errors) {
        setErrors(json.errors);
        setState("idle");
        return;
      }

      setGeneralError(json.error || "Something went wrong on our side.");
      setState("error");
    } catch {
      setGeneralError("We couldn't reach the studio. Check your connection and try again.");
      setState("error");
    }
  };

  if (state === "submitted") {
    return (
      <motion.div
        role="status"
        aria-live="polite"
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
    <form onSubmit={handleSubmit} noValidate className="space-y-10">
      {/* Honeypot — hidden from real users, visible to bots. */}
      <div aria-hidden className="absolute h-0 w-0 overflow-hidden" style={{ left: "-9999px" }}>
        <label htmlFor="company_url">Company URL (leave blank)</label>
        <input
          id="company_url"
          name="company_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      <Field label="Your name" htmlFor="name" error={errors.name}>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          aria-invalid={errors.name ? "true" : undefined}
          aria-describedby={errors.name ? "name-error" : undefined}
          className="block w-full border-b border-border bg-transparent py-3 text-lg text-foreground placeholder:text-muted/60 focus:border-foreground focus:outline-none aria-[invalid=true]:border-foreground"
          placeholder="Ada Lovelace"
        />
      </Field>

      <Field label="Email" htmlFor="email" error={errors.email}>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          aria-invalid={errors.email ? "true" : undefined}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="block w-full border-b border-border bg-transparent py-3 text-lg text-foreground placeholder:text-muted/60 focus:border-foreground focus:outline-none aria-[invalid=true]:border-foreground"
          placeholder="ada@example.com"
        />
      </Field>

      <Field label="Organisation" htmlFor="organisation" optional error={errors.organisation}>
        <input
          id="organisation"
          type="text"
          value={organisation}
          onChange={(e) => setOrganisation(e.target.value)}
          autoComplete="organization"
          aria-invalid={errors.organisation ? "true" : undefined}
          aria-describedby={errors.organisation ? "organisation-error" : undefined}
          className="block w-full border-b border-border bg-transparent py-3 text-lg text-foreground placeholder:text-muted/60 focus:border-foreground focus:outline-none aria-[invalid=true]:border-foreground"
          placeholder="Acme Industries"
        />
      </Field>

      <Field label="The shape of your problem" htmlFor="message" error={errors.message}>
        <textarea
          id="message"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={6}
          aria-invalid={errors.message ? "true" : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="block w-full resize-none border-b border-border bg-transparent py-3 text-lg leading-relaxed text-foreground placeholder:text-muted/60 focus:border-foreground focus:outline-none aria-[invalid=true]:border-foreground"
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

      {state === "error" && generalError ? (
        <p
          role="alert"
          className="border border-foreground p-4 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground"
        >
          {generalError} You can also write directly to{" "}
          <a className="underline underline-offset-4" href="mailto:studio@hydrogen.technology">
            studio@hydrogen.technology
          </a>
          .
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
  error,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  optional?: boolean;
  error?: string;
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
      {error ? (
        <p
          id={`${htmlFor}-error`}
          className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
