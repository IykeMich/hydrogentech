import { Resend } from "resend";

export type IntakePayload = {
  name: string;
  email: string;
  organisation?: string;
  message: string;
};

type SendResult =
  | { ok: true; mode: "sent" | "dev-logged" }
  | { ok: false; error: string };

const escapeHtml = (s: string) =>
  s.replace(/[<>&"']/g, (c) => {
    switch (c) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case '"':
        return "&quot;";
      case "'":
        return "&#39;";
      default:
        return c;
    }
  });

function buildSubject(p: IntakePayload) {
  const org = p.organisation ? ` · ${p.organisation}` : "";
  return `Intake — ${p.name}${org}`;
}

function buildText(p: IntakePayload) {
  return [
    `New intake submission`,
    ``,
    `Name:         ${p.name}`,
    `Email:        ${p.email}`,
    `Organisation: ${p.organisation || "—"}`,
    ``,
    `Message:`,
    ``,
    p.message,
    ``,
    `—`,
    `Sent from the hydrogen.technology contact form.`,
  ].join("\n");
}

function buildHtml(p: IntakePayload) {
  const message = escapeHtml(p.message).replace(/\n/g, "<br />");
  return `<!doctype html>
<html><body style="font-family: -apple-system, system-ui, sans-serif; line-height:1.6; color:#0a0a0b; max-width:560px; margin:0 auto; padding:32px;">
  <p style="font-family: ui-monospace, monospace; font-size:11px; letter-spacing:0.18em; text-transform:uppercase; color:#6b6b6e; margin:0 0 24px;">New intake submission</p>
  <table style="width:100%; border-collapse:collapse; font-size:14px;">
    <tr><td style="padding:8px 0; color:#6b6b6e; width:140px; vertical-align:top;">Name</td><td style="padding:8px 0;">${escapeHtml(p.name)}</td></tr>
    <tr><td style="padding:8px 0; color:#6b6b6e; vertical-align:top;">Email</td><td style="padding:8px 0;"><a href="mailto:${escapeHtml(p.email)}" style="color:#0a0a0b;">${escapeHtml(p.email)}</a></td></tr>
    <tr><td style="padding:8px 0; color:#6b6b6e; vertical-align:top;">Organisation</td><td style="padding:8px 0;">${escapeHtml(p.organisation || "—")}</td></tr>
  </table>
  <hr style="border:0; border-top:1px solid #e5e5e2; margin:24px 0;" />
  <p style="font-family: ui-monospace, monospace; font-size:11px; letter-spacing:0.18em; text-transform:uppercase; color:#6b6b6e; margin:0 0 16px;">Message</p>
  <div style="font-size:15px; line-height:1.7; color:#0a0a0b;">${message}</div>
  <hr style="border:0; border-top:1px solid #e5e5e2; margin:32px 0;" />
  <p style="font-family: ui-monospace, monospace; font-size:11px; letter-spacing:0.18em; text-transform:uppercase; color:#6b6b6e; margin:0;">Sent from the hydrogen.technology contact form.</p>
</body></html>`;
}

export async function sendIntakeEmail(payload: IntakePayload): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL || "Hydrogen Technologies <onboarding@resend.dev>";
  const to = process.env.RESEND_TO_EMAIL || "studio@hydrogen.technology";

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.log("\n[contact-form / dev fallback] RESEND_API_KEY is unset — logging intake instead of sending.");
      console.log(buildText(payload));
      console.log("");
      return { ok: true, mode: "dev-logged" };
    }
    return { ok: false, error: "Mail provider is not configured." };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: `${payload.name} <${payload.email}>`,
      subject: buildSubject(payload),
      text: buildText(payload),
      html: buildHtml(payload),
    });
    if (error) {
      console.error("[contact-form] resend error:", error);
      return { ok: false, error: "Mail provider rejected the request." };
    }
    return { ok: true, mode: "sent" };
  } catch (err) {
    console.error("[contact-form] unexpected error:", err);
    return { ok: false, error: "Mail provider is unreachable." };
  }
}
