import { createHmac } from "node:crypto";
import { isIP } from "node:net";

const STARKNET_ADDRESS = /^0x[0-9a-fA-F]{1,64}$/;

export function isStarknetAddress(value: string): boolean {
  return STARKNET_ADDRESS.test(value);
}

/** MoonPay's HMAC-SHA256, base64, keyed with the secret key. */
export function moonPaySign(secretKey: string, message: string): string {
  return createHmac("sha256", secretKey).update(message).digest("base64");
}

/**
 * The client IP in the form MoonPay matches: dotted-quad IPv4 or lower-case
 * IPv6, IPv4-mapped addresses unmapped, ports and brackets removed.
 */
export function normalizeIp(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let ip = raw.trim();
  if (ip.startsWith("[")) ip = ip.slice(1, ip.indexOf("]"));
  else if (/^\d{1,3}(\.\d{1,3}){3}:\d+$/.test(ip)) ip = ip.slice(0, ip.lastIndexOf(":"));
  ip = ip.toLowerCase();
  if (ip.startsWith("::ffff:") && isIP(ip.slice(7)) === 4) ip = ip.slice(7);
  return isIP(ip) ? ip : null;
}

/** The visitor's IP behind Railway's proxy: X-Real-IP, else the first X-Forwarded-For. */
export function clientIp(headers: Headers): string | null {
  return normalizeIp(headers.get("x-real-ip") ?? headers.get("x-forwarded-for")?.split(",")[0]);
}

export interface MoonPayKeys {
  publishableKey: string;
  secretKey: string;
}

/**
 * A signed MoonPay link that buys STRK on Starknet for the Starknet account `address`, bound to the
 * visitor's IP. Test keys open MoonPay's sandbox.
 */
export function moonPayStarknetBuyUrl(keys: MoonPayKeys, address: string, ip: string | null): string {
  const host = keys.publishableKey.startsWith("pk_live_") ? "https://buy.moonpay.com" : "https://buy-sandbox.moonpay.com";
  const params = new URLSearchParams({ apiKey: keys.publishableKey, currencyCode: "strk_strk", walletAddress: address });
  if (ip) params.set("allowedIpAddress", moonPaySign(keys.secretKey, ip));
  const query = `?${params}`;
  return `${host}/${query}&signature=${encodeURIComponent(moonPaySign(keys.secretKey, query))}`;
}
