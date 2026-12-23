"use client";

import { AccountSection, WalletSettingsPage, useWalletSecurity } from "@medialane/ui";
import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "@medialane/ui/button";
import { SettingsGate } from "@/components/settings/settings-gate";
import { ReplaceWalletDialog, REPLACE_WALLET_WARNING } from "@/components/wallet/replace-wallet-dialog";
import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";
import { EXPLORER_URL } from "@/lib/constants";
import { mediaWallet } from "@/lib/wallet/client";
import { unlockOwnerKey } from "@/lib/wallet/passkey";
import { loadSealedOwner } from "@/lib/wallet/store";
import { useT } from "@medialane/ui/i18n";

export default function WalletPage() {
  const t = useT();
  const { address, isDeployed } = useWalletNativeSession();
  const security = useWalletSecurity(address, mediaWallet);
  const [replaceOpen, setReplaceOpen] = useState(false);

  return (
    <>
      <SettingsGate>
        <WalletSettingsPage
          address={address}
          isDeployed={isDeployed}
          explorerUrl={EXPLORER_URL}
          security={security}
          loadSealed={loadSealedOwner}
          unlock={unlockOwnerKey}
        >
          <AccountSection icon={RefreshCw} destructive title={t("Generate new wallet")} description={t(REPLACE_WALLET_WARNING)}>
            <Button onClick={() => setReplaceOpen(true)} variant="destructive" size="sm">
              {t("Generate a new wallet")}
            </Button>
          </AccountSection>
        </WalletSettingsPage>
      </SettingsGate>
      <ReplaceWalletDialog open={replaceOpen} onOpenChange={setReplaceOpen} />
    </>
  );
}
