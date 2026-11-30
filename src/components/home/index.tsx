"use client";

import { HomePage as SharedHomePage } from "@medialane/ui";
import type { ApiCollection } from "@medialane/sdk";

export function HomePage({ initialFeatured }: { initialFeatured?: ApiCollection[] }) {
  return <SharedHomePage initialFeatured={initialFeatured} />;
}
