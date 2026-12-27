"use client";

import { LaunchpadPage } from "@medialane/ui";
import { SHARED_CLAIM_KEYS } from "@/lib/claims";

export function LaunchpadContent() {
  return <LaunchpadPage hideGroups={["claims"]} excludeKeys={[...SHARED_CLAIM_KEYS]} />;
}
