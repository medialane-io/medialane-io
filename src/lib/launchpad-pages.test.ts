import { expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { LAUNCHPAD_ROUTE_OVERRIDES } from "@medialane/ui";
import { SHARED_CLAIM_KEYS } from "./claims";

test("every launchpad card opens a page this app has", () => {
  const claims: readonly string[] = SHARED_CLAIM_KEYS;
  const missing = Object.entries(LAUNCHPAD_ROUTE_OVERRIDES)
    .filter(([key]) => !claims.includes(key))
    .map(([, { href }]) => href!)
    .filter((href) => !existsSync(join(import.meta.dir, "../app/[locale]", href, "page.tsx")));
  expect(missing).toEqual([]);
});
