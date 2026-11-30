"use client";

import { PortfolioOrders, useMedialaneApp } from "@medialane/ui";

export default function PortfolioOffersPage() {
  const { walletAddress } = useMedialaneApp();
  return walletAddress ? <PortfolioOrders view="offers" address={walletAddress} /> : null;
}
