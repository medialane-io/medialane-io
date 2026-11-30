import { expect, test } from "bun:test";

const PAGE_LEVEL_USERS = [
  "../../lib/use-market-actions.tsx",
  "./listings-grid.tsx",
  "../../app/[locale]/asset/[chain]/[contract]/[tokenId]/asset-marketplace-dialogs.tsx",
  "../portfolio/portfolio-actions.tsx",
];
const DIALOG_MODULE = /from "(?:@\/components\/marketplace|\.)\/(purchase|offer|listing|transfer|accept-offer|cancel-order|counter-offer)-dialog"/;

test("pages load marketplace dialogs only when they are needed", async () => {
  for (const file of PAGE_LEVEL_USERS) {
    const src = await Bun.file(new URL(file, import.meta.url)).text();
    expect(src.match(DIALOG_MODULE)?.[0] ?? null, file).toBeNull();
  }
});
