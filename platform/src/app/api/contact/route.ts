import nodemailer from "nodemailer";
import { enquiryBody, enquirySubject, limits, topics, type Enquiry } from "@/lib/contact";
import { site } from "@/lib/site";

const WINDOW = 60 * 60 * 1000;
const PER_VISITOR = 5;
const PER_SITE = 60;
let recent: { visitor: string; at: number }[] = [];

/** Keeps spam bots from using up the mailbox's daily sending limit. Counts reset when the server restarts. */
function tooMany(visitor: string) {
  const now = Date.now();
  recent = recent.filter((r) => now - r.at < WINDOW);
  if (recent.length >= PER_SITE || recent.filter((r) => r.visitor === visitor).length >= PER_VISITOR) return true;
  recent.push({ visitor, at: now });
  return false;
}

const oneLine = (value: unknown) => (typeof value === "string" ? value.replace(/[\r\n\t]+/g, " ").trim() : "");

function read(data: Record<string, unknown>): Enquiry | null {
  const enquiry = {
    name: oneLine(data.name),
    email: oneLine(data.email),
    topic: oneLine(data.topic),
    message: typeof data.message === "string" ? data.message.trim() : "",
  };
  const valid =
    enquiry.name && enquiry.name.length <= limits.name &&
    enquiry.email.length <= limits.email && /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(enquiry.email) &&
    topics.includes(enquiry.topic) &&
    enquiry.message && enquiry.message.length <= limits.message;
  return valid ? enquiry : null;
}

const reply = (status: number, error?: string) => Response.json(error ? { error } : { ok: true }, { status });

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 20_000) return reply(413, "too_large");

  let data: unknown;
  try { data = JSON.parse(raw); } catch { return reply(400, "invalid"); }
  if (!data || typeof data !== "object") return reply(400, "invalid");
  const fields = data as Record<string, unknown>;

  // Hidden field that people never see. Bots fill it in, so pretend it worked.
  if (fields.website) return reply(200);

  const enquiry = read(fields);
  if (!enquiry) return reply(400, "invalid");

  const { SMTP_USER, SMTP_PASSWORD, SMTP_HOST = "smtp.hostinger.com", SMTP_PORT = "465", CONTACT_TO = site.email } = process.env;
  if (!SMTP_USER || !SMTP_PASSWORD) {
    console.error("Contact form: SMTP_USER or SMTP_PASSWORD is not set.");
    return reply(503, "not_configured");
  }
  if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown")) return reply(429, "too_many");

  try {
    const mailer = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: SMTP_PORT !== "587", // 587 starts plain and upgrades; requireTLS makes that upgrade compulsory
      requireTLS: true,
      auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });
    await mailer.sendMail({
      from: { name: `${site.name} website`, address: SMTP_USER },
      to: CONTACT_TO,
      replyTo: { name: enquiry.name, address: enquiry.email },
      subject: enquirySubject(enquiry),
      text: enquiryBody(enquiry),
    });
    return reply(200);
  } catch (error) {
    // The reason goes to the server log only. It never contains the visitor's message or the password.
    const { code, responseCode } = error as { code?: string; responseCode?: number };
    console.error("Contact form: sending failed.", code ?? "unknown", responseCode ?? "");
    return reply(502, "send_failed");
  }
}
