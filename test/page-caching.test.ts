import { expect, test } from "bun:test";
import { Glob } from "bun";
import { join } from "node:path";

const APP = join(import.meta.dir, "../src/app");

async function pages() {
  const found: { path: string; source: string; dynamicSegment: boolean }[] = [];
  for await (const path of new Glob("**/page.tsx").scan(APP)) {
    const segments = path.split("/").filter((segment) => segment !== "[locale]");
    const dynamicSegment = segments.some((segment) => segment.startsWith("["));
    found.push({ path, source: await Bun.file(join(APP, path)).text(), dynamicSegment });
  }
  return found;
}

test("no page sets its own revalidate", async () => {
  const revalidating = (await pages())
    .filter(({ source }) => /export const revalidate\b/.test(source))
    .map(({ path }) => path);
  expect(revalidating).toEqual([]);
});

test("a page that reads from the server renders on request", async () => {
  const stored = (await pages())
    .filter(({ source }) => source.includes("@/lib/api-server"))
    .filter(({ source, dynamicSegment }) =>
      dynamicSegment
        ? source.includes("export function generateStaticParams")
        : !source.includes('export const dynamic = "force-dynamic"'))
    .map(({ path }) => path);
  expect(stored).toEqual([]);
});

test("unknown top-level paths are rejected without rendering a page", async () => {
  const ipType = (await pages()).find(({ path }) => path.endsWith("[ipType]/page.tsx"));
  expect(ipType?.source).toContain("export const dynamicParams = false");
  expect(ipType?.source).toContain("export function generateStaticParams");
});
