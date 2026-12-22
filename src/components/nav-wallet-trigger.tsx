"use client";

import { useRouter } from "@medialane/ui/router";
import { MediaWalletIcon, NavWalletTrigger as SharedNavWalletTrigger, useMediaWallet, useCreatorProfile } from "@medialane/ui";

import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";

import { resolveImage } from "@/lib/utils";

export function HeaderWalletTrigger() {
  const { address, hasWallet } = useWalletNativeSession();
  const { open } = useMediaWallet();
  const router = useRouter();
  const { profile } = useCreatorProfile(address ?? undefined);
  const avatarUrl = resolveImage(profile?.avatarImage);

  const handleClick = () => {
    if (!hasWallet) {
      router.push("/connect");
    } else {
      open();
    }
  };

  const icon = <MediaWalletIcon className="h-7 w-7" />;

  return (
    <SharedNavWalletTrigger
      connected={hasWallet}
      iconSrc={hasWallet ? avatarUrl ?? undefined : undefined}
      disconnectedIcon={icon}
      connectedIcon={icon}
      onClick={handleClick}
    />
  );
}
