import { clientIp, isStarknetAddress, moonPayStarknetBuyUrl } from "@/lib/moonpay";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * "Add money with MoonPay" in the wallet: signs a MoonPay link that buys STRK
 * for a Starknet account, with the server-only secret key and the visitor's IP,
 * then redirects to it.
 */
export function GET(req: Request): Response {
  const publishableKey = process.env.NEXT_PUBLIC_MOONPAY_PUBLISHABLE_KEY?.trim();
  const secretKey = process.env.MOONPAY_SECRET_KEY?.trim();
  if (!publishableKey || !secretKey) return new Response(null, { status: 404 });

  const address = new URL(req.url).searchParams.get("address") ?? "";
  if (!isStarknetAddress(address)) return new Response(null, { status: 400 });

  return new Response(null, {
    status: 302,
    headers: {
      Location: moonPayStarknetBuyUrl({ publishableKey, secretKey }, address, clientIp(req.headers)),
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
    },
  });
}
