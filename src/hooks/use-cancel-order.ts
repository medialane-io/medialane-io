"use client";

import { useMarketplaceTransaction, cancelOrder, orderNftStandard } from "@medialane/ui";
import { useState } from "react";
import type { ApiOrder } from "@medialane/sdk";

interface UseCancelOrderOptions {
  onSuccess?: () => void;
  tokenStandard?: string;
}

export function useCancelOrder({ onSuccess, tokenStandard }: UseCancelOrderOptions) {
  const tx = useMarketplaceTransaction();
  const [order, setOrder] = useState<ApiOrder | null>(null);

  const select = (next: ApiOrder) => {
    tx.reset();
    setOrder(next);
  };

  const confirm = () => {
    if (!order) return;
    const target = order;
    void tx
      .start((ctx) => cancelOrder(ctx, {
        orderHash: target.orderHash,
        tokenStandard: tokenStandard ?? orderNftStandard(target),
      }))
      .then((ok) => { if (ok) onSuccess?.(); });
  };

  const dismiss = () => {
    if (tx.busy) return;
    tx.reset();
    setOrder(null);
  };

  return {
    order,
    select,
    confirm,
    dismiss,
    phase: tx.phase,
    busy: tx.busy,
    txHash: tx.txHash,
    error: tx.error,
    retryable: tx.retryable,
  };
}

export type CancelOrderHook = ReturnType<typeof useCancelOrder>;
