import { expect, test } from "bun:test";
import { clientIp, isStarknetAddress, moonPayStarknetBuyUrl, moonPaySign, normalizeIp } from "./moonpay";

const ADDRESS = "0x36a8000000000000000000000000000000000020d2";
const keys = { publishableKey: "pk_test_abc", secretKey: "sk_test_xyz" };

test("signs exactly like MoonPay's published test vector", () => {
  const query = "?apiKey=pk_test_DocsVector00&currencyCode=eth&walletAddress=0xde0B295669a9FD93d5F28D9Ec85E40f4cb697BAe";
  expect(moonPaySign("sk_test_DocsVector00", query)).toBe("oIJxSghyzll/BLhUFdQZhkxf7DAS8REFaWr/ibO+K8Q=");
});

test("the link buys STRK on Starknet for the account, signed over its query string", () => {
  const url = new URL(moonPayStarknetBuyUrl(keys, ADDRESS, ["203.0.113.7"]));
  expect(url.origin).toBe("https://buy-sandbox.moonpay.com");
  expect(url.searchParams.get("apiKey")).toBe("pk_test_abc");
  expect(url.searchParams.get("currencyCode")).toBe("strk_strk");
  expect(url.searchParams.get("walletAddress")).toBe(ADDRESS);
  expect(url.searchParams.get("allowedIpAddress")).toBe(moonPaySign("sk_test_xyz", "203.0.113.7"));
  const unsigned = url.search.slice(0, url.search.indexOf("&signature="));
  expect(url.searchParams.get("signature")).toBe(moonPaySign("sk_test_xyz", unsigned));
});

test("live keys open live MoonPay", () => {
  const url = new URL(moonPayStarknetBuyUrl({ publishableKey: "pk_live_abc", secretKey: "sk_live_xyz" }, ADDRESS, []));
  expect(url.origin).toBe("https://buy.moonpay.com");
});

test("binds up to two distinct IPs, ignoring invalid ones", () => {
  const url = new URL(moonPayStarknetBuyUrl(keys, ADDRESS, ["2001:DB8::1", "203.0.113.7", "203.0.113.7", "junk", null]));
  expect(url.searchParams.get("allowedIpAddress")).toBe(
    [moonPaySign("sk_test_xyz", "2001:db8::1"), moonPaySign("sk_test_xyz", "203.0.113.7")].join(","),
  );
});

test("normalizes IPs the way MoonPay matches them", () => {
  expect(normalizeIp(" 203.0.113.7 ")).toBe("203.0.113.7");
  expect(normalizeIp("203.0.113.7:51234")).toBe("203.0.113.7");
  expect(normalizeIp("::FFFF:203.0.113.7")).toBe("203.0.113.7");
  expect(normalizeIp("[2001:DB8::1]:443")).toBe("2001:db8::1");
  expect(normalizeIp("not-an-ip")).toBeNull();
  expect(normalizeIp(null)).toBeNull();
});

test("reads the visitor IP from the proxy headers", () => {
  expect(clientIp(new Headers({ "x-real-ip": "198.51.100.2", "x-forwarded-for": "10.0.0.1" }))).toBe("198.51.100.2");
  expect(clientIp(new Headers({ "x-forwarded-for": "198.51.100.2, 10.0.0.1" }))).toBe("198.51.100.2");
  expect(clientIp(new Headers())).toBeNull();
});

test("accepts only Starknet addresses", () => {
  expect(isStarknetAddress(ADDRESS)).toBe(true);
  expect(isStarknetAddress("0x")).toBe(false);
  expect(isStarknetAddress("javascript:alert(1)")).toBe(false);
});
