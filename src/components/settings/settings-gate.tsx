"use client";

import { ActionButton, PageState } from "@medialane/ui";
import Link from "@medialane/ui/link";
import type { ReactNode } from "react";
import { Wallet } from "lucide-react";
import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";
import { useT } from "@medialane/ui/i18n";

export function SettingsGate({ children }: { children: ReactNode }) {
  const t = useT();
  const { hasWallet } = useWalletNativeSession();
  if (hasWallet) return <>{children}</>;
  return (
    <PageState icon={Wallet} title={t("Secure the account")} description={t("Secure the account to manage creator settings.")}>
      <ActionButton solid asChild>
        <Link href="/connect?redirect_url=/settings">{t("Get started")}</Link>
      </ActionButton>
    </PageState>
  );
}
