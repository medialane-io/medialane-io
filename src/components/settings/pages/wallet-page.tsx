"use client";

import { AccountSection, ExportKeySection, MediaWalletFeatures, MediaWalletHero } from "@medialane/ui";
import Link from "@medialane/ui/link";
import { useState } from "react";
import { KeyRound, LifeBuoy, RefreshCw } from "lucide-react";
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
          <MediaWalletFeatures devices={devices} recoveryReady={guardians ? true : null} />

          {address ? (
            <AccountSection
              icon={KeyRound}
              title={t("Recovery key")}
              description={t("Save this recovery key to back up and recover the Media Wallet on another device.")}
            >
              <ExportKeySection
                loadSealed={loadSealedOwner}
                unlock={unlockOwnerKey}
                actions={
                  <Button asChild variant="soft" size="sm">
                    <Link href="/settings/recovery">
                      <LifeBuoy className="mr-1.5 h-3.5 w-3.5" />
                      {t("Recovery options")}
                    </Link>
                  </Button>
                }
              />
            </AccountSection>
          ) : null}

          <AccountSection
            icon={RefreshCw}
            destructive
            title={t("Generate new wallet")}
            description={t(REPLACE_WALLET_WARNING)}
          >
            <Button onClick={() => setReplaceOpen(true)} variant="destructive-outline" size="sm">
              {t("Generate a new wallet")}
            </Button>
          </AccountSection>
        </SettingsShowcase>
      </SettingsGate>
      <ReplaceWalletDialog open={replaceOpen} onOpenChange={setReplaceOpen} />
    </>
  );
}
