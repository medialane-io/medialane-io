import { formatAmount, parseAmount } from "@medialane/sdk";
import {
  NEAR_INTENTS_STARKNET_COINS,
  type NearIntentsStarknetProblem,
  type NearIntentsStarknetQuote,
  type NearIntentsStarknetQuoteRequest,
  type NearIntentsStarknetStatus,
} from "@medialane/ui/utils/near-intents-starknet";
import { z } from "zod";
import { isStarknetAddress } from "@/lib/moonpay";

const API = "https://1click.chaindefuser.com/v0";
const STRK_ON_STARKNET = "nep141:starknet.omft.near";
const TOLERANCE_BPS = 100;
const SEND_WITHIN_MS = 3 * 60 * 60 * 1000;
const TIMEOUT_MS = 20_000;

const quoteRequest = z.object({
  coin: z.enum(NEAR_INTENTS_STARKNET_COINS.map((coin) => coin.id) as [NearIntentsStarknetQuoteRequest["coin"]]),
  amount: z.string().max(40).regex(/^(\d+\.?\d*|\.\d+)$/).refine((amount) => Number(amount) > 0),
  address: z.string().refine(isStarknetAddress),
  refundTo: z.string().min(1).max(128),
  preview: z.boolean(),
});

export function parseNearIntentsStarknetQuoteRequest(body: unknown): NearIntentsStarknetQuoteRequest | null {
  return quoteRequest.safeParse(body).data ?? null;
}

interface NearIntentsBody {
  message?: string;
  status?: string;
  quote?: { amountInFormatted: string; amountOutFormatted: string; amountOutUsd: string; depositAddress?: string };
}

/** NEAR Intents' 1Click API. The key is optional and lowers its fee; nothing about the visitor goes along. */
async function nearIntents(path: string, init: RequestInit = {}): Promise<{ ok: boolean; body: NearIntentsBody | null }> {
  const key = process.env.NEAR_INTENTS_API_KEY?.trim();
  try {
    const res = await fetch(`${API}${path}`, {
      ...init,
      headers: { "Content-Type": "application/json", ...(key ? { "X-API-Key": key } : {}) },
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return { ok: res.ok, body: await res.json().catch(() => null) };
  } catch {
    return { ok: false, body: null };
  }
}

export type NearIntentsStarknetRefusal = { problem: NearIntentsStarknetProblem; minimum?: string };

/** A price for sending a coin from another network and receiving STRK; with a deposit address unless `preview`. */
export async function nearIntentsStarknetQuote(request: NearIntentsStarknetQuoteRequest): Promise<NearIntentsStarknetQuote | NearIntentsStarknetRefusal> {
  const coin = NEAR_INTENTS_STARKNET_COINS.find((option) => option.id === request.coin)!;
  // NEAR Intents converts what arrives by then and refunds what arrives later. The
  // deadline it answers with is 3 days later, when the address stops working.
  const sendBy = new Date(Date.now() + SEND_WITHIN_MS).toISOString();
  const { ok, body } = await nearIntents("/quote", {
    method: "POST",
    body: JSON.stringify({
      dry: request.preview,
      swapType: "FLEX_INPUT",
      slippageTolerance: TOLERANCE_BPS,
      originAsset: coin.assetId,
      depositType: "ORIGIN_CHAIN",
      destinationAsset: STRK_ON_STARKNET,
      amount: parseAmount(request.amount, coin.decimals),
      refundTo: request.refundTo,
      refundType: "ORIGIN_CHAIN",
      recipient: request.address,
      recipientType: "DESTINATION_CHAIN",
      deadline: sendBy,
    }),
  });

  if (!ok || !body?.quote) {
    const message = body?.message ?? "";
    if (/refundTo/i.test(message)) return { problem: "refund-address" };
    if (/too low/i.test(message)) {
      const minimum = message.match(/at least (\d+)/)?.[1];
      return { problem: "amount-too-low", ...(minimum ? { minimum: formatAmount(minimum, coin.decimals) } : {}) };
    }
    return { problem: "unavailable" };
  }

  const { amountInFormatted, amountOutFormatted, amountOutUsd, depositAddress } = body.quote;
  return {
    amountIn: amountInFormatted,
    strk: amountOutFormatted,
    usd: amountOutUsd,
    ...(request.preview ? {} : { depositAddress, sendBy }),
  };
}

const STATUSES: Record<string, NearIntentsStarknetStatus> = {
  PENDING_DEPOSIT: "waiting",
  INCOMPLETE_DEPOSIT: "waiting",
  KNOWN_DEPOSIT_TX: "converting",
  PROCESSING: "converting",
  SUCCESS: "done",
  REFUNDED: "refunded",
  FAILED: "failed",
};

export async function nearIntentsStarknetStatus(depositAddress: string): Promise<NearIntentsStarknetStatus | null> {
  const { ok, body } = await nearIntents(`/status?${new URLSearchParams({ depositAddress })}`);
  return (ok && STATUSES[body?.status ?? ""]) || null;
}
