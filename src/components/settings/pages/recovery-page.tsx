"use client";

import { useState } from "react";
import { AccountSection } from "@medialane/ui";
import Link from "@medialane/ui/link";
import { Button } from "@medialane/ui/button";
import { KeyRound, LifeBuoy, LogIn } from "lucide-react";
import { RecoverySection } from "@/components/settings/recovery-section";
import { SettingsGate, SettingsPage } from "@/components/settings/settings-page";
import { RecoverWalletDialog } from "@/components/wallet/recover-wallet-dialog";
import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";
import { useT } from "@medialane/ui/i18n";

export default function RecoverySettingsPage() {
  const t = useT();
  const { address } = useWalletNativeSession();
  const [recoverOpen, setRecoverOpen] = useState(false);
  return (
    <>
      <SettingsGate>
        <SettingsPage
          title={t("Recovery")}
          subtitle={t("Ways to restore this wallet on a new browser or device.")}
          icon={<LifeBuoy className="h-4 w-4 text-white" />}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {address ? (
              <AccountSection
                icon={KeyRound}
                title={t("Recovery key")}
                description={t("Save this recovery key to back up and recover the Media Wallet on another device.")}
              >
                <Button asChild size="sm">
                  <Link href="/settings/wallet">{t("Show recovery key")}</Link>
                </Button>
              </AccountSection>
            ) : null}
            <AccountSection
              icon={LogIn}
              title={t("Recover with a key")}
              description={t("Paste a recovery key to switch wallets.")}
            >
              <Button onClick={() => setRecoverOpen(true)} size="sm">
                {t("Enter recovery key")}
              </Button>
            </AccountSection>
            {address ? <RecoverySection /> : null}
          </div>
        </SettingsPage>
      </SettingsGate>
      <RecoverWalletDialog open={recoverOpen} onOpenChange={setRecoverOpen} />
    </>
  );
}
