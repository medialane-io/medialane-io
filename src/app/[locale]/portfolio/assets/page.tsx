"use client";

import { PortfolioAssets, useMedialaneApp } from "@medialane/ui";

export default function PortfolioAssetsPage() {
  const { walletAddress } = useMedialaneApp();
  return walletAddress ? <PortfolioAssets key={walletAddress} address={walletAddress} /> : null;
}
