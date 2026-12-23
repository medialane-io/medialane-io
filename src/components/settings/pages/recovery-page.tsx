"use client";

import { useState } from "react";
import { RecoverySettingsPage } from "@medialane/ui";
import { Button } from "@medialane/ui/button";
import { SettingsGate } from "@/components/settings/settings-gate";
import { RecoverWalletDialog } from "@/components/wallet/recover-wallet-dialog";
import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";
import { getMedialaneClient } from "@/lib/medialane-client";
import { mediaWallet } from "@/lib/wallet/client";
import { unlockOwnerKey } from "@/lib/wallet/passkey";
import { loadSealedOwner } from "@/lib/wallet/store";
import { useT } from "@medialane/ui/i18n";

const api = () => getMedialaneClient().api;

export default function RecoveryPage() {
  const t = useT();
  const { address } = useWalletNativeSession();
  const [recoverOpen, setRecoverOpen] = useState(false);
  return (
    <>
      <SettingsGate>
        <RecoverySettingsPage
          address={address}
          api={api}
          wallet={mediaWallet}
          loadSealed={loadSealedOwner}
          unlock={unlockOwnerKey}
          recoverWithKey={
            <Button onClick={() => setRecoverOpen(true)} size="sm">
              {t("Enter recovery key")}
            </Button>
          }
        />
      </SettingsGate>
      <RecoverWalletDialog open={recoverOpen} onOpenChange={setRecoverOpen} />
    </>
  );
}
