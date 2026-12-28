import { describe, expect, test } from "bun:test";
import { afterEmailCheck, afterRegister } from "./decisions";

describe("after the email is checked", () => {
  test("an address that already has an account is sent a login code", () => {
    expect(afterEmailCheck(true)).toBe("send-code");
  });

  test("a new address is registered", () => {
    expect(afterEmailCheck(false)).toBe("register");
  });
});

describe("after registering", () => {
  test("a freshly created account goes straight to creating its wallet", () => {
    expect(afterRegister("created")).toBe("wallet-setup");
  });

  test("an address that turns out to exist already signs in with a code instead", () => {
    expect(afterRegister("already-exists")).toBe("send-code");
  });
});

test("onboarding decisions do not import zod (they load on every page)", async () => {
  expect(await Bun.file(new URL("./decisions.ts", import.meta.url)).text()).not.toContain('from "zod"');
});
