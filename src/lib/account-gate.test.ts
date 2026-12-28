import { test, expect } from "bun:test";
import { UserFacingError } from "@medialane/ui";
import { requireSignedIn, SESSION_REQUIRED } from "./account-gate";

test("requireSignedIn refuses a missing session with copy a user can read", () => {
  expect(() => requireSignedIn(undefined)).toThrow(UserFacingError);
  expect(() => requireSignedIn(null)).toThrow(SESSION_REQUIRED);
  expect(() => requireSignedIn({ accountId: "acc_1" })).not.toThrow();
});
