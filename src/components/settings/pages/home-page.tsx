"use client";

import {
  AccountSettingsRows,
  AccountStatus,
  PortfolioSnapshot,
  RewardsSnapshot,
  SettingsGroup,
  SettingsPage,
  SettingsRow,
  useCollectionsByOwner,
  useMyUsernameClaim,
  useTokensByOwner,
  useUserOrders,
  useWalletSecurity,
} from "@medialane/ui";
import { ImageIcon, User } from "lucide-react";
import { SettingsGate } from "@/components/settings/settings-gate";
import { useAccountEmail } from "@/hooks/use-account-email";
import { useWalletNativeSession } from "@/hooks/use-wallet-native-session";
import { usernameRow } from "@/lib/settings/rows";
import { mediaWallet } from "@/lib/wallet/client";
import { useT } from "@medialane/ui/i18n";

export default function SettingsHomePage() {
  const t = useT();
  const { address, isDeployed } = useWalletNativeSession();
  const { status: email } = useAccountEmail();
  const { username, claim } = useMyUsernameClaim();
  const { tokens } = useTokensByOwner(address ?? null, 1, 100);
  const { orders } = useUserOrders(address ?? null);
  const { collections } = useCollectionsByOwner(address ?? null);
  const { devices, recovery } = useWalletSecurity(address, mediaWallet);

  const activeListings = orders.filter((o) => o.status === "ACTIVE" && o.offer.itemType !== "ERC20");
  return (
    <SettingsGate>
      <SettingsPage
        title={t("Settings")}
        subtitle={t("The public profile and the account.")}
        back={false}
        aside={
          <>
            <AccountStatus address={address} email={email} walletDeployed={isDeployed} devices={devices} recovery={recovery} />
            <PortfolioSnapshot assets={tokens.length} listings={activeListings.length} collections={collections.length} />
            <RewardsSnapshot address={address} />
          </>
        }
      >
        <AccountSettingsRows email={email} walletDeployed={isDeployed} recovery={recovery} />

        <SettingsGroup label={t("Profile")}>
          <SettingsRow
            href="/settings/profile"
            icon={User}
            label={t("Profile details")}
            status={usernameRow(username, claim?.status ?? null)}
          />
          <SettingsRow href="/settings/appearance" icon={ImageIcon} label={t("Avatar & theme")} />
        </SettingsGroup>
      </SettingsPage>
    </SettingsGate>
  );
}
