"use client";

import { AccountSection, WalletSettingsPage } from "@medialane/ui";
import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "@medialane/ui/button";
import { SettingsGate } from "@/components/settings/settings-gate";
import { ReplaceWalletDialog, REPLACE_WALLET_WARNING } from "@/components/wallet/replace-wallet-dialog";
import { EXPLORER_URL } from "@/lib/constants";
import { appWallet } from "@/lib/wallet/client";
import { useT } from "@medialane/ui/i18n";

export default function WalletPage() {
  const t = useT();
  const [replaceOpen, setReplaceOpen] = useState(false);

  return (
    <>
      <SettingsGate>
        <WalletSettingsPage wallet={appWallet} explorerUrl={EXPLORER_URL}>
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
