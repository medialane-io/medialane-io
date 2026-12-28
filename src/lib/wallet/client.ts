"use client";

import { createAppWallet } from "@medialane/ui";
import { getMedialaneClient } from "@/lib/medialane-client";
import { sessionEmail } from "@medialane/ui/utils/use-session";

const CANONICAL_RP_ID = "www.medialane.io";

export function relyingPartyId(host: string): string {
  return host === "medialane.io" || host.endsWith(".medialane.io") ? CANONICAL_RP_ID : host;
}

/** Where existing wallets are saved and how their passkeys open them. Changing a value locks people out of their wallets. */
export const WALLET_IDENTITY = {
  appName: "Medialane",
  storeKey: "medialane-io.wallet.owner.v1",
  changeEvent: "mlio-wallet",
  prfSalt: "medialane://io/owner-key/v1",
  hkdfInfo: "medialane-io-owner-key",
};

export const appWallet = createAppWallet({
  ...WALLET_IDENTITY,
  relyingPartyId: () => relyingPartyId(location.hostname),
  getClient: getMedialaneClient,
  loadAccountEmail: sessionEmail,
});

export const { ownerStore, passkeyOwner, walletConsent, mediaWallet } = appWallet;
