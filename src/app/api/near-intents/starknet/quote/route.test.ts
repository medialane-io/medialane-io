import { afterEach, beforeEach, expect, test } from "bun:test";
import { POST } from "./route";

const ADDRESS = "0x36a8000000000000000000000000000000000020d2";
const REFUND = "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045";
const request = { coin: "usdc-base", amount: "50", address: ADDRESS, refundTo: REFUND, preview: true };

const realFetch = globalThis.fetch;
let calls: { url: string; headers: Headers; body: Record<string, unknown> }[] = [];
let near: () => Response;

beforeEach(() => {
  calls = [];
  near = () => Response.json({ quote: { amountInFormatted: "50.0", amountOutFormatted: "768.67", amountOutUsd: "49.92" } });
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    calls.push({ url: String(url), headers: new Headers(init.headers), body: JSON.parse(String(init.body)) });
    return near();
  }) as unknown as typeof fetch;
});

afterEach(() => {
  globalThis.fetch = realFetch;
  delete process.env.NEAR_INTENTS_API_KEY;
});

const post = (body: unknown, origin = "https://www.medialane.io") =>
  POST({
    headers: new Map([["origin", origin], ["host", "www.medialane.io"], ["x-real-ip", "198.51.100.2"]]),
    json: async () => body,
  } as unknown as Request);

test("a preview asks for STRK on Starknet for the account and returns only the price", async () => {
  const res = await post(request);
  expect(res.status).toBe(200);
  expect(res.headers.get("cache-control")).toBe("no-store");
  expect(await res.json()).toEqual({ amountIn: "50.0", strk: "768.67", usd: "49.92" });
  expect(calls[0]!.url).toBe("https://1click.chaindefuser.com/v0/quote");
  expect(calls[0]!.body).toMatchObject({
    dry: true,
    swapType: "FLEX_INPUT",
    slippageTolerance: 100,
    originAsset: "nep141:base-0x833589fcd6edb6e08f4c7c32d4f71b54bda02913.omft.near",
    depositType: "ORIGIN_CHAIN",
    destinationAsset: "nep141:starknet.omft.near",
    amount: "50000000",
    refundTo: REFUND,
    refundType: "ORIGIN_CHAIN",
    recipient: ADDRESS,
    recipientType: "DESTINATION_CHAIN",
  });
});

test("without preview it returns the deposit address and a time to send by, 3 hours away", async () => {
  near = () => Response.json({ quote: { amountInFormatted: "0.5", amountOutFormatted: "1", amountOutUsd: "1", depositAddress: "bc1qexample", deadline: "2026-12-06T22:00:00.000Z" } });
  const res = await post({ ...request, coin: "btc-bitcoin", amount: "0.5", preview: false });
  expect(await res.json()).toEqual({ amountIn: "0.5", strk: "1", usd: "1", depositAddress: "bc1qexample", sendBy: "2026-12-06T22:00:00.000Z" });
  expect(calls[0]!.body.dry).toBe(false);
  expect(calls[0]!.body.amount).toBe("50000000");
  const wait = Date.parse(String(calls[0]!.body.deadline)) - Date.now();
  expect(wait).toBeGreaterThan(3 * 3_600_000 - 5_000);
  expect(wait).toBeLessThanOrEqual(3 * 3_600_000);
});

test("only the listed coins, real amounts and Starknet accounts reach NEAR", async () => {
  for (const bad of [{ coin: "doge" }, { amount: "0" }, { amount: "-1" }, { amount: "abc" }, { address: "https://evil.example" }, { refundTo: "" }, { preview: "yes" }]) {
    expect((await post({ ...request, ...bad })).status).toBe(400);
  }
  expect((await post(undefined)).status).toBe(400);
  expect(calls).toEqual([]);
});

test("other sites can't use the route", async () => {
  const res = await post(request, "https://evil.example");
  expect(res.status).toBe(403);
  expect(calls).toEqual([]);
});

test("the key goes along only when it is set, and the visitor's IP never does", async () => {
  await post(request);
  expect(calls[0]!.headers.has("x-api-key")).toBe(false);
  process.env.NEAR_INTENTS_API_KEY = "secret";
  await post(request);
  expect(calls[1]!.headers.get("x-api-key")).toBe("secret");
  expect([...calls[1]!.headers.values()].join()).not.toContain("198.51.100.2");
});

test("says what NEAR refused", async () => {
  const refuse = (message: string) => () => Response.json({ message }, { status: 400 });
  near = refuse("refundTo is not valid");
  expect(await (await post(request)).json()).toEqual({ problem: "refund-address" });
  near = refuse("Amount is too low for bridge, try at least 150000");
  expect(await (await post(request)).json()).toEqual({ problem: "amount-too-low", minimum: "0.15" });
  near = refuse("No liquidity available");
  const res = await post(request);
  expect(res.status).toBe(502);
  expect(await res.json()).toEqual({ problem: "unavailable" });
});

test("NEAR being down is unavailable", async () => {
  near = () => { throw new Error("down"); };
  const res = await post(request);
  expect(res.status).toBe(502);
  expect(await res.json()).toEqual({ problem: "unavailable" });
});
