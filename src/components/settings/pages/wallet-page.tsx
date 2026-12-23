"use client";

import { AccountSection, ExportKeySection, MediaWalletActions, MediaWalletFeatures, MediaWalletHero } from "@medialane/ui";
import { useState } from "react";
import { KeyRound, RefreshCw } from "lucide-react";
import { Button } from "@medialane/ui/button";
import { SettingsGate, SettingsShowcase } from "@/components/settings/settings-page";
import { useSecurityStatus } from "@/hooks/use-security-status";
import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";
import { EXPLORER_URL } from "@/lib/constants";
import { ReplaceWalletDialog, REPLACE_WALLET_WARNING } from "@/components/wallet/replace-wallet-dialog";
import { unlockOwnerKey } from "@/lib/wallet/passkey";
import { loadSealedOwner } from "@/lib/wallet/store";
import { useT } from "@medialane/ui/i18n";

export default function WalletSettingsPage() {
  const t = useT();
  const { address, isDeployed } = useWalletNativeSession();
  const { devices, guardians } = useSecurityStatus(address);
  const [replaceOpen, setReplaceOpen] = useState(false);

  return (
    <>
      <SettingsGate>
        <SettingsShowcase>
          <MediaWalletHero address={address} isDeployed={isDeployed} explorerUrl={EXPLORER_URL} />
          <MediaWalletFeatures />
          <MediaWalletActions devices={devices} recoveryReady={guardians ? true : null}>
            {address ? (
              <AccountSection
                icon={KeyRound}
                title={t("Recovery key")}
                description={t("Save this recovery key to back up and recover the Media Wallet on another device.")}
              >
                <ExportKeySection loadSealed={loadSealedOwner} unlock={unlockOwnerKey} />
              </AccountSection>
            ) : null}
            <AccountSection
              icon={RefreshCw}
              destructive
              title={t("Generate new wallet")}
              description={t(REPLACE_WALLET_WARNING)}
            >
              <Button onClick={() => setReplaceOpen(true)} variant="destructive" size="sm">
                {t("Generate a new wallet")}
              </Button>
            </AccountSection>
          </MediaWalletActions>
        </SettingsShowcase>
      </SettingsGate>
      <ReplaceWalletDialog open={replaceOpen} onOpenChange={setReplaceOpen} />
    </>
  );
}
