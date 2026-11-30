"use client";

import { useParams } from "next/navigation";
import { AccountPage } from "@medialane/ui";

export default function AccountPageClient() {
  const { address } = useParams<{ address: string }>();
  return <AccountPage address={address} />;
}
