import { sendIntakeEmail } from "@/lib/contact-mail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldErrors = Partial<Record<"name" | "email" | "organisation" | "message", string>>;

function validate(input: Record<string, unknown>): {
  ok: boolean;
  data?: { name: string; email: string; organisation: string; message: string };
  errors?: FieldErrors;
} {
  const errors: FieldErrors = {};

  const name = typeof input.name === "string" ? input.name.trim() : "";
  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > 200) errors.name = "Name is too long.";

  const email = typeof input.email === "string" ? input.email.trim() : "";
  if (!email) errors.email = "Please enter your email.";
  else if (email.length > 320) errors.email = "Email is too long.";
  else if (!EMAIL_RE.test(email)) errors.email = "That doesn't look like a valid email.";

  const organisation = typeof input.organisation === "string" ? input.organisation.trim() : "";
  if (organisation.length > 200) errors.organisation = "Organisation name is too long.";

  const message = typeof input.message === "string" ? input.message.trim() : "";
  if (message.length < 10) errors.message = "A few more words, please — at least ten characters.";
  else if (message.length > 5000) errors.message = "That's longer than 5,000 characters.";

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }
  return { ok: true, data: { name, email, organisation, message } };
}

function isValidOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    const o = new URL(origin);
    const host = req.headers.get("host");
    if (host && o.host === host) return true;
    if (o.hostname === "localhost" || o.hostname === "127.0.0.1") return true;
    if (o.hostname === "hydrogen.technology" || o.hostname.endsWith(".hydrogen.technology")) return true;
    if (o.hostname.endsWith(".vercel.app")) return true;
    return false;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  if (!isValidOrigin(req)) {
    return Response.json({ ok: false, error: "Origin not permitted." }, { status: 403 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  // Honeypot — silently succeed without sending
  const honeypot = typeof body.company_url === "string" ? body.company_url : "";
  if (honeypot.trim().length > 0) {
    return Response.json({ ok: true });
  }

  const v = validate(body);
  if (!v.ok || !v.data) {
    return Response.json({ ok: false, errors: v.errors }, { status: 400 });
  }

  const result = await sendIntakeEmail(v.data);
  if (!result.ok) {
    return Response.json(
      { ok: false, error: result.error || "Could not send your note." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
