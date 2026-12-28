"use client";

import { useRouter, usePathname } from "@medialane/ui/router";
import { Wallet } from "lucide-react";
import { useMediaWallet, useWalletAdapter, type MedialaneApp } from "@medialane/ui";
import { requireSignedIn } from "@/lib/account-gate";
import { connectHref } from "@/lib/connect-href";
import { useSession } from "@medialane/ui/utils/use-session";
import { appWallet } from "@/lib/wallet/client";
import { resolveImage } from "@/lib/utils";
import { useT } from "@medialane/ui/i18n";

export function useAppAdapter(): MedialaneApp {
  const t = useT();
  const wallet = useWalletAdapter(appWallet);
  const { session } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const { open: openWallet } = useMediaWallet();
  return {
    ...wallet,
    onRequireWallet: () => router.push(connectHref(pathname)),
    ensureSignedIn: async () => requireSignedIn(session),
    connectLabel: t("Connect with email"),
    verifyEmailHref: "/settings/email",
    companion: {
      title: t("Trade with a Starknet wallet"),
      description: t("Interact with this asset on the permissionless Medialane Dapp."),
      icon: Wallet,
      origin: "https://starknet.medialane.io",
    },
    resolveImage,
    onTopUp: () => openWallet({ name: "home", autoOpenFundAccount: true }),
  };
}
