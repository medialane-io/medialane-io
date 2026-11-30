"use client";

import { PortfolioCollections } from "@medialane/ui";
import { ClaimCollectionPanel } from "@medialane/ui";

export default function PortfolioCollectionsPage() {
  return <PortfolioCollections claimPanel={<ClaimCollectionPanel />} />;
}
