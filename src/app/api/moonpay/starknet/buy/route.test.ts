import { afterEach, beforeEach, expect, test } from "bun:test";
import { GET } from "./route";
import { moonPaySign } from "@/lib/moonpay";

const ADDRESS = "0x36a8000000000000000000000000000000000020d2";
const get = (query: string, headers: Record<string, string> = {}) =>
  GET(new Request(`https://www.medialane.io/api/moonpay/starknet/buy${query}`, { headers }));

beforeEach(() => {
  process.env.NEXT_PUBLIC_MOONPAY_PUBLISHABLE_KEY = "pk_test_abc";
  process.env.MOONPAY_SECRET_KEY = "sk_test_xyz";
});

afterEach(() => {
  delete process.env.NEXT_PUBLIC_MOONPAY_PUBLISHABLE_KEY;
  delete process.env.MOONPAY_SECRET_KEY;
});

test("404 until both MoonPay keys are set", () => {
  delete process.env.MOONPAY_SECRET_KEY;
  expect(get(`?address=${ADDRESS}`).status).toBe(404);
});

test("rejects anything that isn't a Starknet address", () => {
  expect(get("?address=https://evil.example").status).toBe(400);
  expect(get("").status).toBe(400);
});

test("first asks MoonPay which IP it sees for this browser", async () => {
  const res = get(`?address=${ADDRESS}`);
  expect(res.status).toBe(200);
  expect(res.headers.get("content-type")).toContain("text/html");
  expect(res.headers.get("cache-control")).toBe("no-store");
  const html = await res.text();
  expect(html).toContain("https://api.moonpay.com/v4/ip_address?apiKey=pk_test_abc");
  expect(html).toContain(`/api/moonpay/starknet/buy?address=${ADDRESS}&ip=`);
  expect(html).not.toContain("sk_test_xyz");
});

test("then redirects to a link signed for the IP MoonPay sees and the one we see", () => {
  const res = get(`?address=${ADDRESS}&ip=2804:4398:43:5980::5c8`, { "x-real-ip": "45.70.167.56" });
  expect(res.status).toBe(302);
  expect(res.headers.get("cache-control")).toBe("no-store");
  const location = new URL(res.headers.get("location")!);
  expect(location.origin).toBe("https://buy-sandbox.moonpay.com");
  expect(location.searchParams.get("walletAddress")).toBe(ADDRESS);
  expect(location.searchParams.get("allowedIpAddress")).toBe(
    [moonPaySign("sk_test_xyz", "2804:4398:43:5980::5c8"), moonPaySign("sk_test_xyz", "45.70.167.56")].join(","),
  );
  expect(location.searchParams.has("signature")).toBe(true);
  expect(location.href).not.toContain("sk_test_xyz");
});

test("if MoonPay's lookup failed, the link is bound to the IP we see", () => {
  const location = new URL(get(`?address=${ADDRESS}&ip=`, { "x-real-ip": "45.70.167.56" }).headers.get("location")!);
  expect(location.searchParams.get("allowedIpAddress")).toBe(moonPaySign("sk_test_xyz", "45.70.167.56"));
});
