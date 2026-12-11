"use client";

import { useRouter, usePathname } from "@medialane/ui/router";
import { Wallet } from "lucide-react";
import { useMediaWallet, type MedialaneApp } from "@medialane/ui";
import { requireAccount, requireSignedIn } from "@/lib/account-gate";
import { connectHref } from "@/lib/connect-href";
import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";
import { useSession } from "@medialane/ui/utils/use-session";
import { getMedialaneClient } from "@/lib/medialane-client";
import { lockVenueSigner } from "@/lib/wallet/venue-signer";
import { resolveImage } from "@/lib/utils";
import { useT } from "@medialane/ui/i18n";

export function useAppAdapter(): MedialaneApp {
  const t = useT();
  const { address, signer } = useWalletNativeSession();
  const { session } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const { open: openWallet } = useMediaWallet();
  return {
    getClient: getMedialaneClient,
    walletAddress: address ?? null,
    onRequireWallet: () => router.push(connectHref(pathname)),
    ensureSignedIn: async () => requireSignedIn(session),
    signedIn: !!session,
    releaseSigner: () => {
      if (signer) lockVenueSigner(signer.address);
    },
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
    getSigner: () => {
      requireAccount(signer);
      return {
        address: signer.address,
        execute: (calls, opts) => signer.execute(calls, opts),
        signTypedData: (data) => signer.signTypedData(data),
      };
    },
  };
}
