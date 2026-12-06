import { nearIntentsStarknetStatus } from "@/lib/near-intents";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };

/** "Ramp funds with NEAR Intents": how the transfer sent to `depositAddress` is going. */
export async function GET(req: Request): Promise<Response> {
  const depositAddress = new URL(req.url).searchParams.get("depositAddress");
  if (!depositAddress) return new Response(null, { status: 400 });
  const status = await nearIntentsStarknetStatus(depositAddress);
  return status
    ? Response.json({ status }, { headers: NO_STORE })
    : Response.json({ problem: "unavailable" }, { status: 502, headers: NO_STORE });
}
