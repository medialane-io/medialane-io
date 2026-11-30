"use client";

import { PortfolioOrders, useMedialaneApp } from "@medialane/ui";

export default function PortfolioReceivedPage() {
  const { walletAddress } = useMedialaneApp();
  return walletAddress ? <PortfolioOrders view="received" address={walletAddress} /> : null;
}
