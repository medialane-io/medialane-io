import { createHmac, timingSafeEqual } from "node:crypto";

const SINGLE_EMAIL = /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/;
const FROM_NAME = /^[^\r\n<>@:"]{1,40}$/;
const HMAC_KEY = "mail-relay-auth";
const SMTP_ERROR_CODE = /^E[A-Z_]{2,20}$/;
const SMTP_COMMAND = /^[A-Z][A-Z0-9 ]{0,19}$/;

export interface RelayEmail {
  to: string;
  fromName: string;
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
}

export const isSingleEmailAddress = (value: string): boolean => value.length <= 254 && SINGLE_EMAIL.test(value);

export function isRelayAuthorized(secret: string, provided: string): boolean {
  const expected = createHmac("sha256", HMAC_KEY).update(secret).digest();
  const actual = createHmac("sha256", HMAC_KEY).update(provided).digest();
  return timingSafeEqual(expected, actual);
}

const text = (value: unknown, max: number): string | null =>
  typeof value === "string" && value.length > 0 && value.length <= max ? value : null;

export function parseRelayEmail(body: unknown): RelayEmail | null {
  if (typeof body !== "object" || body === null) return null;
  const b = body as Record<string, unknown>;
  const to = text(b.to, 254);
  const fromName = text(b.fromName, 40);
  const subject = text(b.subject, 200);
  const html = text(b.html, 200_000);
  const plain = text(b.text, 100_000);
  if (!to || !fromName || !subject || !html || !plain) return null;
  if (!isSingleEmailAddress(to) || !FROM_NAME.test(fromName) || /[\r\n]/.test(subject)) return null;
  if (b.replyTo === undefined) return { to, fromName, subject, html, text: plain };
  const replyTo = text(b.replyTo, 254);
  if (!replyTo || !isSingleEmailAddress(replyTo)) return null;
  return { to, fromName, replyTo, subject, html, text: plain };
}

export interface SmtpFailure {
  code?: string;
  responseCode?: number;
  command?: string;
}

export function smtpFailure(err: unknown): SmtpFailure {
  if (typeof err !== "object" || err === null) return {};
  const { code, responseCode, command } = err as Record<string, unknown>;
  const failure: SmtpFailure = {};
  if (typeof code === "string" && SMTP_ERROR_CODE.test(code)) failure.code = code;
  if (typeof responseCode === "number" && Number.isInteger(responseCode) && responseCode >= 200 && responseCode < 600) {
    failure.responseCode = responseCode;
  }
  if (typeof command === "string" && SMTP_COMMAND.test(command)) failure.command = command;
  return failure;
}
