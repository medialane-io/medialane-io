"use client";

import { HomePage as SharedHomePage } from "@medialane/ui";
import type { ApiCollection } from "@medialane/sdk";
import { useT } from "@medialane/ui/i18n";

export function HomePage({ initialFeatured }: { initialFeatured?: ApiCollection[] }) {
  const t = useT();
  return (
    <>
      <h1 className="sr-only">{t("Medialane Creator Launchpad & NFT Marketplace")}</h1>
      <SharedHomePage initialFeatured={initialFeatured} />
    </>
  );
}
