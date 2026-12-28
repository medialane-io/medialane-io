"use client";

import { MediaWalletOverlay, type MediaWalletHeaderIdentity, type StarknetFundingOptions, useCreatorProfile, useMyUsernameClaim } from "@medialane/ui";
import { appWallet } from "@/lib/wallet/client";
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

function useHeaderIdentity(address: string): MediaWalletHeaderIdentity {
  const { profile } = useCreatorProfile(address);
  const { username } = useMyUsernameClaim();
  return {
    avatarUrl: resolveImage(profile?.avatarImage),
    headline: username ? `@${username}` : undefined,
  };
}

export function MediaWalletApp() {
  return (
    <MediaWalletOverlay
      wallet={appWallet}
      resolveImage={resolveImage}
      explorerUrl={EXPLORER_URL}
      emailBanner={EMAIL_BANNER}
      useHeaderIdentity={useHeaderIdentity}
      starknetFunding={STARKNET_FUNDING}
    />
  );
}
