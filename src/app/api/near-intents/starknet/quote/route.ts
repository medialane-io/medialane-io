import { isSameOrigin } from "@medialane/sdk";
import { nearIntentsStarknetQuote, parseNearIntentsStarknetQuoteRequest } from "@/lib/near-intents";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };

/** "Ramp funds with NEAR Intents": what arrives in STRK and, without `preview`, the address to send to. */
export async function POST(req: Request): Promise<Response> {
  if (!isSameOrigin(req)) return new Response(null, { status: 403 });
  const request = parseNearIntentsStarknetQuoteRequest(await req.json().catch(() => null));
  if (!request) return Response.json({ problem: "unavailable" }, { status: 400, headers: NO_STORE });

  const result = await nearIntentsStarknetQuote(request);
  const status = !("problem" in result) ? 200 : result.problem === "unavailable" ? 502 : 400;
  return Response.json(result, { status, headers: NO_STORE });
}
