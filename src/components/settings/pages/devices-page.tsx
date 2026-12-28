"use client";

import { DevicesSettingsPage } from "@medialane/ui";
import { SettingsGate } from "@/components/settings/settings-gate";
import { SignOutOtherDevices } from "@/components/settings/sign-out-other-devices";
import { appWallet } from "@/lib/wallet/client";

export default function DevicesPage() {
  return (
    <SettingsGate>
      <DevicesSettingsPage wallet={appWallet}>
        <SignOutOtherDevices />
      </DevicesSettingsPage>
    </SettingsGate>
  );
}
