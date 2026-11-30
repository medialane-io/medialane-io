"use client";

import { PortfolioOrders, useMedialaneApp } from "@medialane/ui";

export default function PortfolioCounterOffersPage() {
  const { walletAddress } = useMedialaneApp();
  return walletAddress ? <PortfolioOrders view="counter-offers" address={walletAddress} /> : null;
}
