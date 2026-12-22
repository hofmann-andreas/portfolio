import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

import { CONTACT_EMAIL } from "@/config/site";
import { isMistypedEmail } from "@/feature/contact/util/email-domains";
import {
  EMAIL_PATTERN,
  MESSAGE_LENGTH,
  NAME_LENGTH,
  NAME_PATTERN,
} from "@/utils/form-validation/form-validation";

// nodemailer needs Node's net/tls modules, which the Edge runtime doesn't have.
export const runtime = "nodejs";

interface ContactFields {
  name: string;
  email: string;
  message: string;
}

const asText = (value: unknown) => (typeof value === "string" ? value.trim() : "");

/** Re-checks the client-side rules, since anyone can post to this route directly. */
function parseFields(body: Record<string, unknown>): ContactFields | null {
  // Collapse whitespace so a name can't smuggle line breaks into the subject header.
  const name = asText(body.name).replace(/\s+/g, " ");
  const email = asText(body.email);
  const message = asText(body.message);

  const isValid =
    name.length >= NAME_LENGTH.min &&
    name.length <= NAME_LENGTH.max &&
    NAME_PATTERN.test(name) &&
    EMAIL_PATTERN.test(email) &&
    !isMistypedEmail(email) &&
    message.length >= MESSAGE_LENGTH.min &&
    message.length <= MESSAGE_LENGTH.max;

  return isValid ? { name, email, message } : null;
}

/**
 * Browsers always send Origin on a POST, so this stops other websites from submitting
 * the form in their visitors' browsers. Scripts can fake the header, so the rate limit
 * on /api/contact in the Vercel firewall does the real abuse protection.
 * Comparing with Host keeps the check working on localhost and preview deployments.
 */
function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return false;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Valid JSON can still be null, an array or a primitive, which have no fields to read.
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: the "subject" field is hidden from people, so only bots fill it in.
  // Answer as if it worked so they don't learn to skip it.
  if (asText(body.subject)) {
    return NextResponse.json({ ok: true });
  }

  const fields = parseFields(body);
  if (!fields) {
    return NextResponse.json({ error: "Invalid fields" }, { status: 400 });
  }

  if (!process.env.SMTP_PASSWORD) {
    console.error("Contact form: SMTP_PASSWORD is not set");
    return NextResponse.json({ error: "Not configured" }, { status: 503 });
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.porkbun.com",
    port: 465,
    secure: true,
    auth: { user: CONTACT_EMAIL, pass: process.env.SMTP_PASSWORD },
  });

  try {
    await transporter.sendMail({
      from: { name: "Portfolio contact form", address: CONTACT_EMAIL },
      to: CONTACT_EMAIL,
      replyTo: { name: fields.name, address: fields.email },
      subject: `Portfolio contact: ${fields.name}`,
      text: `Name: ${fields.name}\nEmail: ${fields.email}\n\n${fields.message}`,
    });
  } catch (error) {
    // Log the failure only, never the message, so visitor data stays out of Vercel's logs.
    console.error(
      "Contact form: sending failed",
      error instanceof Error ? error.message : "unknown error"
    );
    return NextResponse.json({ error: "Sending failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
