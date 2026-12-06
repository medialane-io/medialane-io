import { afterEach, expect, test } from "bun:test";
import { GET } from "./route";

const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

const get = (query = "?depositAddress=0xabc") => GET(new Request(`https://www.medialane.io/api/near-intents/starknet/status${query}`));

test("turns NEAR's statuses into ours", async () => {
  for (const [theirs, ours] of [
    ["PENDING_DEPOSIT", "waiting"],
    ["INCOMPLETE_DEPOSIT", "waiting"],
    ["KNOWN_DEPOSIT_TX", "converting"],
    ["PROCESSING", "converting"],
    ["SUCCESS", "done"],
    ["REFUNDED", "refunded"],
    ["FAILED", "failed"],
  ]) {
    let asked = "";
    globalThis.fetch = (async (url: string) => {
      asked = String(url);
      return Response.json({ status: theirs, quoteResponse: { secret: true } });
    }) as unknown as typeof fetch;
    const res = await get();
    expect(await res.json()).toEqual({ status: ours });
    expect(res.headers.get("cache-control")).toBe("no-store");
    expect(asked).toBe("https://1click.chaindefuser.com/v0/status?depositAddress=0xabc");
  }
});

test("needs a deposit address", async () => {
  expect((await get("")).status).toBe(400);
});

test("an answer it can't read is unavailable", async () => {
  globalThis.fetch = (async () => new Response("oops", { status: 500 })) as unknown as typeof fetch;
  expect((await get()).status).toBe(502);
});
