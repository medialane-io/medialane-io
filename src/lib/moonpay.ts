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
 * The IP in the form MoonPay matches: dotted-quad IPv4 or lower-case IPv6,
 * IPv4-mapped addresses unmapped, ports and brackets removed.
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
 * A signed MoonPay link that buys STRK on Starknet for the Starknet account
 * `address`, bound to the visitor's IPs. MoonPay requires `allowedIpAddress`
 * and accepts up to two hashes (one IPv4, one IPv6). Test keys open the sandbox.
 */
export function moonPayStarknetBuyUrl(keys: MoonPayKeys, address: string, ips: (string | null)[]): string {
  const host = keys.publishableKey.startsWith("pk_live_") ? "https://buy.moonpay.com" : "https://buy-sandbox.moonpay.com";
  const params = new URLSearchParams({ apiKey: keys.publishableKey, currencyCode: "strk_strk", walletAddress: address });
  const unique = [...new Set(ips.map(normalizeIp).filter((ip): ip is string => ip !== null))].slice(0, 2);
  if (unique.length) params.set("allowedIpAddress", unique.map((ip) => moonPaySign(keys.secretKey, ip)).join(","));
  const query = `?${params}`;
  return `${host}/${query}&signature=${encodeURIComponent(moonPaySign(keys.secretKey, query))}`;
}

/**
 * The first step of "Add money with MoonPay": a page that asks MoonPay which IP
 * it sees for this browser, then comes back with it as `ip`. medialane.io is
 * IPv4-only, so a dual-stack visitor reaches MoonPay over IPv6 and only MoonPay
 * can tell us that address.
 */
export function moonPayStarknetIpPage(publishableKey: string, address: string): string {
  const next = JSON.stringify(`/api/moonpay/starknet/buy?address=${encodeURIComponent(address)}&ip=`);
  const lookup = JSON.stringify(`https://api.moonpay.com/v4/ip_address?apiKey=${encodeURIComponent(publishableKey)}`);
  return `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><title>MoonPay</title></head>
<body style="margin:0;display:grid;place-items:center;min-height:100vh;font-family:system-ui,sans-serif;color:#555">
<p>Opening MoonPay…</p>
<script>
(function () {
  var done = false;
  function go(ip) { if (done) return; done = true; location.replace(${next} + encodeURIComponent(ip || "")); }
  setTimeout(function () { go(""); }, 5000);
  fetch(${lookup}).then(function (r) { return r.json(); }).then(function (d) { go(d && d.ipAddress); }, function () { go(""); });
})();
</script>
</body></html>`;
}
