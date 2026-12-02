import { type NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { isRelayAuthorized, parseRelayEmail, smtpFailure } from "@/lib/mail-relay";

export const runtime = "nodejs";

export async function POST(req: NextRequest): Promise<NextResponse> {
  const relaySecret = process.env.MAIL_RELAY_SECRET;
  if (!relaySecret) return NextResponse.json({ error: "Not configured" }, { status: 503 });
  if (!isRelayAuthorized(relaySecret, req.headers.get("x-relay-secret") ?? "")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const email = parseRelayEmail(await req.json().catch(() => null));
  if (!email) return NextResponse.json({ error: "Invalid email" }, { status: 400 });

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_FROM_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return NextResponse.json({ error: "Not configured" }, { status: 503 });

  try {
    const port = Number(SMTP_PORT) || 587;
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transporter.sendMail({
      from: { name: email.fromName, address: CONTACT_FROM_EMAIL || SMTP_USER },
      to: email.to,
      replyTo: email.replyTo,
      subject: email.subject,
      html: email.html,
      text: email.text,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    const failure = smtpFailure(err);
    console.error("[mail-relay] send failed", failure);
    return NextResponse.json({ error: "Send failed", ...failure }, { status: 502 });
  }
}
