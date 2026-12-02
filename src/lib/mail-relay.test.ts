import { describe, expect, test } from "bun:test";
import { isRelayAuthorized, isSingleEmailAddress, parseRelayEmail, smtpFailure } from "./mail-relay";

test("the right secret is authorized and anything else is not", () => {
  expect(isRelayAuthorized("s3cret", "s3cret")).toBe(true);
  expect(isRelayAuthorized("s3cret", "other")).toBe(false);
  expect(isRelayAuthorized("s3cret", "")).toBe(false);
});

test("only a single plain address is accepted", () => {
  expect(isSingleEmailAddress("alice@example.com")).toBe(true);
  expect(isSingleEmailAddress("a@b.co, c@d.co")).toBe(false);
  expect(isSingleEmailAddress("Alice <a@b.co>")).toBe(false);
  expect(isSingleEmailAddress("a@b.co\r\nBcc: c@d.co")).toBe(false);
});

describe("a finished email", () => {
  const email = { to: "a@b.co", fromName: "Acme", subject: "Your verification code", html: "<p>482913</p>", text: "482913" };

  test("is accepted as sent by the backend", () => {
    expect(parseRelayEmail(email)).toEqual(email);
  });

  test("keeps a reply address when there is one", () => {
    expect(parseRelayEmail({ ...email, replyTo: "p@q.co" })?.replyTo).toBe("p@q.co");
  });

  test("is refused with a bad recipient, reply address, sender name or subject", () => {
    expect(parseRelayEmail({ ...email, to: "a@b.co, c@d.co" })).toBeNull();
    expect(parseRelayEmail({ ...email, replyTo: "x" })).toBeNull();
    expect(parseRelayEmail({ ...email, fromName: 'Bank <security@x.com>' })).toBeNull();
    expect(parseRelayEmail({ ...email, subject: "Hi\r\nBcc: c@d.co" })).toBeNull();
  });

  test("is refused when a part is missing or too long", () => {
    expect(parseRelayEmail({ ...email, html: "" })).toBeNull();
    expect(parseRelayEmail({ ...email, text: undefined })).toBeNull();
    expect(parseRelayEmail({ ...email, subject: "x".repeat(201) })).toBeNull();
    expect(parseRelayEmail(null)).toBeNull();
    expect(parseRelayEmail("x")).toBeNull();
  });
});

describe("an SMTP failure", () => {
  test("keeps the error code, server response code and command", () => {
    const err = Object.assign(new Error("Invalid login: 535 5.7.8 Username and Password not accepted"), {
      code: "EAUTH",
      responseCode: 535,
      command: "AUTH PLAIN",
      response: "535 5.7.8 Username and Password not accepted",
    });
    expect(smtpFailure(err)).toEqual({ code: "EAUTH", responseCode: 535, command: "AUTH PLAIN" });
  });

  test("never keeps the message or the server response, which can carry addresses", () => {
    const err = Object.assign(new Error('Invalid recipient "a@b.co"'), {
      code: "EENVELOPE",
      responseCode: 550,
      command: "RCPT TO",
      response: "550 5.1.1 <a@b.co> does not exist",
    });
    expect(JSON.stringify(smtpFailure(err))).not.toContain("a@b.co");
  });

  test("drops fields that are not in the expected shape", () => {
    expect(smtpFailure({ code: "a@b.co", responseCode: "535", command: "RCPT TO:<a@b.co>" })).toEqual({});
    expect(smtpFailure({ responseCode: 99 })).toEqual({});
    expect(smtpFailure(new Error("Connection timeout"))).toEqual({});
    expect(smtpFailure(null)).toEqual({});
  });
});
