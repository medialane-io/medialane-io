"use client";

import { ArrowDown, ArrowUp } from "lucide-react";
import type { ApiCoin } from "@medialane/sdk";
import { CoinPage, useMediaWallet } from "@medialane/ui";
import { useT } from "@medialane/ui/i18n";
import { CoinSwapWidget } from "@/components/coin/coin-swap-widget";
import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";

const WALLET_BUTTON =
  "flex items-center justify-center gap-2 rounded-2xl border border-border/60 bg-card/70 py-3 text-sm font-semibold transition-colors hover:bg-card";

function WalletActions({ coin }: { coin: ApiCoin }) {
  const t = useT();
  const { hasWallet } = useWalletNativeSession();
  const { open } = useMediaWallet();
  if (!hasWallet) return null;

  const symbol = coin.symbol ?? "COIN";
  const token = { symbol, name: coin.name ?? symbol, address: coin.contractAddress, decimals: coin.decimals };

  return (
    <div className="grid grid-cols-2 gap-3">
      <button type="button" onClick={() => open({ name: "send", token })} className={WALLET_BUTTON}>
        <ArrowUp className="h-4 w-4" /> {t("Send {symbol}", { symbol })}
      </button>
      <button type="button" onClick={() => open({ name: "home", autoOpenFundAccount: true })} className={WALLET_BUTTON}>
        <ArrowDown className="h-4 w-4" /> {t("Receive")}
      </button>
    </div>
  );
}

export function CoinExploreClient({ address }: { address: string }) {
  return (
    <CoinPage
      address={address}
      actions={(coin, price) => (
        <>
          {price?.quoteSymbol && (
            <CoinSwapWidget
              coinAddress={coin.contractAddress}
              coinSymbol={coin.symbol ?? "COIN"}
              coinDecimals={coin.decimals}
              quoteSymbol={price.quoteSymbol}
            />
          )}
          <WalletActions coin={coin} />
        </>
      )}
    />
  );
}
