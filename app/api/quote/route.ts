import { NextResponse } from "next/server";
import { SITE } from "@/config/site";
import { findQuoteService } from "@/content/quote-services";

/*
 * Receives Request a Quote submissions from the English and Arabic forms and
 * emails them to the agency inbox through Resend (https://resend.com).
 *
 * Environment variables:
 *   RESEND_API_KEY    Resend API key with sending access.
 *   QUOTE_FROM_EMAIL  Sender on a domain verified in Resend,
 *                     e.g. "Deals Origin Website <quotes@dealsorigin.com>".
 *   QUOTE_TO_EMAIL    Optional. Inbox that receives enquiries; defaults to SITE.email.
 */

export const runtime = "nodejs";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[0-9() .-]{7,20}$/;
// Control characters, including line breaks, are not allowed in single-line fields.
const CONTROL = /[\u0000-\u001f\u007f]/;

type Field = "name" | "contact" | "service" | "details";

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

const fail = (status: number, error: string, fields?: Field[]) =>
  NextResponse.json({ ok: false, error, ...(fields ? { fields } : {}) }, { status });

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object") return fail(400, "validation");
    body = parsed as Record<string, unknown>;
  } catch {
    return fail(400, "validation");
  }

  // Hidden field that people never fill in. Bots that do are not told they were filtered.
  if (text(body.company)) return NextResponse.json({ ok: true });

  const name = text(body.name);
  const contact = text(body.contact);
  const service = findQuoteService(text(body.service));
  const details = text(body.details);
  const lang = body.lang === "ar" ? "ar" : "en";

  const isEmail = EMAIL.test(contact);
  const isPhone = PHONE.test(contact) && contact.replace(/\D/g, "").length >= 7;

  const invalid: Field[] = [];
  if (name.length < 2 || name.length > 100 || CONTROL.test(name)) invalid.push("name");
  if (contact.length > 254 || CONTROL.test(contact) || !(isEmail || isPhone)) invalid.push("contact");
  if (!service) invalid.push("service");
  if (details.length < 8 || details.length > 5000) invalid.push("details");
  if (invalid.length) return fail(422, "validation", invalid);

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.QUOTE_FROM_EMAIL;
  const to = process.env.QUOTE_TO_EMAIL || SITE.email;
  if (!apiKey || !from) {
    console.error("Quote form: RESEND_API_KEY or QUOTE_FROM_EMAIL is not set.");
    return fail(503, "unavailable");
  }

  const message = [
    `Name: ${name}`,
    `${isEmail ? "Email" : "Phone"}: ${contact}`,
    `Service: ${service!.en}`,
    `Form language: ${lang === "ar" ? "Arabic" : "English"}`,
    "",
    "Project details:",
    details,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `Quote request: ${service!.en} — ${name}`,
        text: message,
        ...(isEmail ? { reply_to: contact } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error(`Quote form: Resend responded ${response.status}`, await response.text());
      return fail(502, "delivery");
    }
  } catch (error) {
    console.error("Quote form: delivery request failed", error);
    return fail(502, "delivery");
  }

  return NextResponse.json({ ok: true });
}
