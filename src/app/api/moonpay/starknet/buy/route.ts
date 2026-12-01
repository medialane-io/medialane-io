import { clientIp, isStarknetAddress, moonPayStarknetBuyUrl } from "@/lib/moonpay";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * "Add money with MoonPay" in the wallet: signs a MoonPay link that buys STRK
 * for a Starknet account with the server-only secret key, then redirects to it.
 *
 * IP matching is off unless MOONPAY_IP_MATCHING=on. medialane.io is IPv4-only
 * behind Railway while MoonPay is dual-stack, so a dual-stack visitor reaches
 * MoonPay over IPv6 and never matches the IPv4 we see. Without
 * allowedIpAddress MoonPay still validates the signature. Turn it on once
 * medialane.io sits behind a dual-stack front that reports both IPs.
 */
export function GET(req: Request): Response {
  const publishableKey = process.env.NEXT_PUBLIC_MOONPAY_PUBLISHABLE_KEY?.trim();
  const secretKey = process.env.MOONPAY_SECRET_KEY?.trim();
  if (!publishableKey || !secretKey) return new Response(null, { status: 404 });

  const address = new URL(req.url).searchParams.get("address") ?? "";
  if (!isStarknetAddress(address)) return new Response(null, { status: 400 });

  const ip = process.env.MOONPAY_IP_MATCHING?.trim() === "on" ? clientIp(req.headers) : null;

  return new Response(null, {
    status: 302,
    headers: {
      Location: moonPayStarknetBuyUrl({ publishableKey, secretKey }, address, ip),
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
    },
  });
}
