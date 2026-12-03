"use client";

import { AddressDisplay, ExportKeySection, AccountSection, useMediaWallet } from "@medialane/ui";
import Link from "@medialane/ui/link";
import { useState } from "react";
import { ArrowUpRight, KeyRound, LifeBuoy, RefreshCw, ShieldCheck, Wallet } from "lucide-react";
import { Button } from "@medialane/ui/button";
import { SettingsGate, SettingsPage } from "@/components/settings/settings-page";
import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";
import { EXPLORER_URL } from "@/lib/constants";
import { ReplaceWalletDialog, REPLACE_WALLET_WARNING } from "@/components/wallet/replace-wallet-dialog";
import { unlockOwnerKey } from "@/lib/wallet/passkey";
import { loadSealedOwner } from "@/lib/wallet/store";
import { useT } from "@medialane/ui/i18n";

export default function WalletSettingsPage() {
  const t = useT();
  const { address } = useWalletNativeSession();
  const { open: openWalletPanel } = useMediaWallet();
  const [replaceOpen, setReplaceOpen] = useState(false);

  return (
    <>
      <SettingsGate>
        <SettingsPage
          title={t("Wallet")}
          subtitle={t("Your wallet and how to keep it safe.")}
          icon={<Wallet className="h-4 w-4 text-white" />}
        >
          <AccountSection
            icon={ShieldCheck}
            title={t("Media Wallet")}
            description={t(
              "Your self-custodial wallet: an audited, battle-tested smart contract that keeps your assets safe and secure.",
            )}
          >
            {address ? (
              <>
                <div className="space-y-1.5">
                  <p className="text-sm text-muted-foreground">
                    {t("This is your unique onchain address on Starknet.")}
                  </p>
                  <AddressDisplay address={address} chars={33} showCopy className="break-all" />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button onClick={() => openWalletPanel()} size="sm">
                    <Wallet className="mr-1.5 h-3.5 w-3.5" />
                    {t("Open wallet")}
                  </Button>
                  <Button asChild variant="soft" size="sm">
                    <a href={`${EXPLORER_URL}/contract/${address}`} target="_blank" rel="noopener noreferrer">
                      {t("View account on external explorer")}
                      <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
                    </a>
                  </Button>
                </div>
              </>
            ) : null}
          </AccountSection>

          {address ? (
            <AccountSection
              icon={KeyRound}
              title={t("Recovery key")}
              description={t("Save this recovery key to back up and recover your Media Wallet on another device.")}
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
            <Button
              onClick={() => setReplaceOpen(true)}
              variant="ghost"
              size="sm"
              className="border border-destructive/50 text-destructive hover:bg-destructive/10 hover:text-destructive"
            >
              {t("Generate a new wallet")}
            </Button>
          </AccountSection>
        </SettingsPage>
      </SettingsGate>
      <ReplaceWalletDialog open={replaceOpen} onOpenChange={setReplaceOpen} />
    </>
  );
}
