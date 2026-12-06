"use client";

import { LevelBadge, MediaWalletOverlay, type MediaWalletHeaderIdentity, type StarknetFundingOptions, useCreatorProfile, useRewards } from "@medialane/ui";

import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";
import { useWalletWriteAction } from "@/hooks/use-wallet-write-action";
import { useEmailVerificationStatus } from "@/hooks/use-email-verification-required";

import { useMyUsernameClaim } from "@medialane/ui";

import { useSession } from "@medialane/ui/utils/use-session";
import { mediaWallet } from "@/lib/wallet/client";
import { resolveImage } from "@/lib/utils";
import { APP_URL, EXPLORER_URL, MOONPAY_ENABLED, RAMP_HOST_API_KEY } from "@/lib/constants";
import { emailBannerText } from "@/lib/settings/rows";

const EMAIL_BANNER = { href: "/verify", text: emailBannerText };

/** "Fund your account": each provider row appears once its key is set. */
const STARKNET_FUNDING: StarknetFundingOptions = {
  moonPayStarknetBuyUrl: MOONPAY_ENABLED
    ? (address) => `/api/moonpay/starknet/buy?address=${encodeURIComponent(address)}`
    : null,
  rampStarknet: RAMP_HOST_API_KEY
    ? { hostApiKey: RAMP_HOST_API_KEY, hostAppName: "Medialane", hostLogoUrl: `${APP_URL}/android-chrome-512x512.png` }
    : null,
  layerswapStarknet: true,
  nearIntentsStarknetApi: "/api/near-intents/starknet",
};

function useAccountEmail(): string | null {
  return useSession().session?.email ?? null;
}

function useHeaderIdentity(address: string): MediaWalletHeaderIdentity {
  const { profile } = useCreatorProfile(address);
  const { username } = useMyUsernameClaim();
  const { data: rewards } = useRewards(address);
  return {
    avatarUrl: resolveImage(profile?.avatarImage),
    headline: username ? `@${username}` : undefined,
    badge: rewards ? (
      <LevelBadge
        level={rewards.currentLevel}
        name={rewards.currentLevelName}
        badgeColor={rewards.badgeColor}
        size="sm"
        className="absolute -bottom-2 -right-4 shadow-md"
      />
    ) : undefined,
  };
}

export function MediaWalletApp() {
  return (
    <MediaWalletOverlay
      wallet={mediaWallet}
      resolveImage={resolveImage}
      explorerUrl={EXPLORER_URL}
      emailBanner={EMAIL_BANNER}
      useWalletSession={useWalletNativeSession}
      useWriteAction={useWalletWriteAction}
      useEmailStatus={useEmailVerificationStatus}
      useAccountEmail={useAccountEmail}
      useHeaderIdentity={useHeaderIdentity}
      starknetFunding={STARKNET_FUNDING}
    />
  );
}
