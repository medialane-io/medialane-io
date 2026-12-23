import { describe, expect, test } from "bun:test";
import { accountTitle, emailBannerText, legacySettingsPath, usernameRow } from "./rows";

describe("the username row", () => {
  test("shows the handle once it is approved", () => {
    expect(usernameRow("ada", null)).toEqual({ value: "@ada", tone: "ok" });
  });

  test("tells a pending or rejected claim apart", () => {
    expect(usernameRow(null, "PENDING")).toEqual({ value: "Under review", tone: "muted" });
    expect(usernameRow(null, "REJECTED")).toEqual({ value: "Rejected", tone: "warn" });
  });

  test("says nothing when there is no claim at all", () => {
    expect(usernameRow(null, null)).toBeUndefined();
  });

  test("an approved handle wins over an older claim record", () => {
    expect(usernameRow("ada", "REJECTED")).toEqual({ value: "@ada", tone: "ok" });
  });
});

describe("the account title", () => {
  test("is the name when there is one", () => {
    expect(accountTitle("Ada", "a@b.co")).toBe("Ada");
  });

  test("falls back to the email, then to a plain label, never a prompt", () => {
    expect(accountTitle(null, "a@b.co")).toBe("a@b.co");
    expect(accountTitle("", "a@b.co")).toBe("a@b.co");
    expect(accountTitle(undefined, null)).toBe("Account");
  });
});

describe("links to the old tabbed settings", () => {
  test("the account tab now lives on the email page and the profile tab on the profile page", () => {
    expect(legacySettingsPath("account")).toBe("/settings/email");
    expect(legacySettingsPath("profile")).toBe("/settings/profile");
  });

  test("anything else stays on the settings home", () => {
    expect(legacySettingsPath(undefined)).toBeNull();
    expect(legacySettingsPath("")).toBeNull();
    expect(legacySettingsPath("nonsense")).toBeNull();
  });
});

describe("the line under 'Verify your email' in the wallet panel", () => {
  test("names the date when there is one", () => {
    expect(emailBannerText("2026-10-10T12:00:00.000Z")).toBe("Confirm by 10 October");
  });

  test("falls back to the general reason when there is no date", () => {
    expect(emailBannerText(null)).toBe("Confirm the email");
    expect(emailBannerText(undefined)).toBe("Confirm the email");
  });
});
