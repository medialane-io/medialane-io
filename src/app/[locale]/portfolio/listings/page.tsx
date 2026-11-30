"use client";

import { PortfolioOrders, useMedialaneApp } from "@medialane/ui";

export default function PortfolioListingsPage() {
  const { walletAddress } = useMedialaneApp();
  return walletAddress ? <PortfolioOrders view="listings" address={walletAddress} /> : null;
}
