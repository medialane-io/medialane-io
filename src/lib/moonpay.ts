import { createHmac } from "node:crypto";

const STARKNET_ADDRESS = /^0x[0-9a-fA-F]{1,64}$/;

export function isStarknetAddress(value: string): boolean {
  return STARKNET_ADDRESS.test(value);
}

/** MoonPay's HMAC-SHA256, base64, keyed with the secret key. */
export function moonPaySign(secretKey: string, message: string): string {
  return createHmac("sha256", secretKey).update(message).digest("base64");
}

export interface MoonPayKeys {
  publishableKey: string;
  secretKey: string;
}

/**
 * A signed MoonPay link that buys STRK on Starknet for the Starknet account
 * `address`. Test keys open MoonPay's sandbox.
 *
 * No IP binding (`allowedIpAddress`): medialane.io is IPv4-only behind Railway
 * while MoonPay is dual-stack, so a dual-stack visitor reaches MoonPay over
 * IPv6 and would never match. Add it here once medialane.io serves IPv6 too.
 */
export function moonPayStarknetBuyUrl(keys: MoonPayKeys, address: string): string {
  const host = keys.publishableKey.startsWith("pk_live_") ? "https://buy.moonpay.com" : "https://buy-sandbox.moonpay.com";
  const query = `?${new URLSearchParams({ apiKey: keys.publishableKey, currencyCode: "strk_strk", walletAddress: address })}`;
  return `${host}/${query}&signature=${encodeURIComponent(moonPaySign(keys.secretKey, query))}`;
}
