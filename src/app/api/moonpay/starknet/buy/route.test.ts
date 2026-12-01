import { afterEach, expect, test } from "bun:test";
import { GET } from "./route";

const ADDRESS = "0x36a8000000000000000000000000000000000020d2";
const get = (query: string, headers: Record<string, string> = {}) =>
  GET(new Request(`https://www.medialane.io/api/moonpay/starknet/buy${query}`, { headers }));

afterEach(() => {
  delete process.env.NEXT_PUBLIC_MOONPAY_PUBLISHABLE_KEY;
  delete process.env.MOONPAY_SECRET_KEY;
  delete process.env.MOONPAY_IP_MATCHING;
});

test("404 until both MoonPay keys are set", () => {
  process.env.NEXT_PUBLIC_MOONPAY_PUBLISHABLE_KEY = "pk_test_abc";
  expect(get(`?address=${ADDRESS}`).status).toBe(404);
});

test("rejects anything that isn't a Starknet address", () => {
  process.env.NEXT_PUBLIC_MOONPAY_PUBLISHABLE_KEY = "pk_test_abc";
  process.env.MOONPAY_SECRET_KEY = "sk_test_xyz";
  expect(get("?address=https://evil.example").status).toBe(400);
  expect(get("").status).toBe(400);
});

test("redirects to a signed MoonPay link for the account, without IP matching by default", () => {
  process.env.NEXT_PUBLIC_MOONPAY_PUBLISHABLE_KEY = "pk_test_abc";
  process.env.MOONPAY_SECRET_KEY = "sk_test_xyz";
  const res = get(`?address=${ADDRESS}`, { "x-real-ip": "203.0.113.7" });
  expect(res.status).toBe(302);
  expect(res.headers.get("cache-control")).toBe("no-store");
  const location = new URL(res.headers.get("location")!);
  expect(location.origin).toBe("https://buy-sandbox.moonpay.com");
  expect(location.searchParams.get("walletAddress")).toBe(ADDRESS);
  expect(location.searchParams.has("allowedIpAddress")).toBe(false);
  expect(location.searchParams.has("signature")).toBe(true);
  expect(location.href).not.toContain("sk_test_xyz");
});

test("MOONPAY_IP_MATCHING=on binds the link to the visitor's IP", () => {
  process.env.NEXT_PUBLIC_MOONPAY_PUBLISHABLE_KEY = "pk_test_abc";
  process.env.MOONPAY_SECRET_KEY = "sk_test_xyz";
  process.env.MOONPAY_IP_MATCHING = "on";
  const location = new URL(get(`?address=${ADDRESS}`, { "x-real-ip": "203.0.113.7" }).headers.get("location")!);
  expect(location.searchParams.has("allowedIpAddress")).toBe(true);
});
