"use client";

import { DiscoverPage as SharedDiscoverPage } from "@medialane/ui";
import { useT } from "@medialane/ui/i18n";

export function DiscoverPage() {
  const t = useT();
  return <SharedDiscoverPage heroHeadline={t("Explore and trade")} />;
}
