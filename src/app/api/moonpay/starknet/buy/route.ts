import { clientIp, isStarknetAddress, moonPayStarknetBuyUrl, moonPayStarknetIpPage } from "@/lib/moonpay";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" };

/**
 * "Add money with MoonPay" in the wallet, for a Starknet account.
 *
 * 1. Without `ip`: a page asks MoonPay which IP it sees for this browser and
 *    comes back with it.
 * 2. With `ip`: signs a MoonPay link that buys STRK, bound to that IP and the
 *    one we see, with the server-only secret key, and redirects to it.
 */
export function GET(req: Request): Response {
  const publishableKey = process.env.NEXT_PUBLIC_MOONPAY_PUBLISHABLE_KEY?.trim();
  const secretKey = process.env.MOONPAY_SECRET_KEY?.trim();
  if (!publishableKey || !secretKey) return new Response(null, { status: 404 });

  const params = new URL(req.url).searchParams;
  const address = params.get("address") ?? "";
  if (!isStarknetAddress(address)) return new Response(null, { status: 400 });

  const moonPayIp = params.get("ip");
  if (moonPayIp === null) {
    return new Response(moonPayStarknetIpPage(publishableKey, address), {
      headers: { ...NO_STORE, "Content-Type": "text/html; charset=utf-8" },
    });
  }

  return new Response(null, {
    status: 302,
    headers: { ...NO_STORE, Location: moonPayStarknetBuyUrl({ publishableKey, secretKey }, address, [moonPayIp, clientIp(req.headers)]) },
  });
}
