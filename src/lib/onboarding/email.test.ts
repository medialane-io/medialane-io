import { describe, expect, test } from "bun:test";
import { isEmailAddress } from "./email";

describe("the email field", () => {
  test("accepts a full address", () => {
    expect(isEmailAddress("name@example.com")).toBe(true);
  });

  test("refuses text that is not an address", () => {
    expect(isEmailAddress("bfjsdbkfjs")).toBe(false);
    expect(isEmailAddress("name@")).toBe(false);
    expect(isEmailAddress("")).toBe(false);
  });
});
