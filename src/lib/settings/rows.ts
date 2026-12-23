import { formatDeadline, type RowStatus } from "@medialane/ui";

export function usernameRow(approved: string | null, claimStatus: string | null): RowStatus | undefined {
  if (approved) return { value: `@${approved}`, tone: "ok" };
  if (claimStatus === "PENDING") return { value: "Under review", tone: "muted" };
  if (claimStatus === "REJECTED") return { value: "Rejected", tone: "warn" };
  return undefined;
}

export function accountTitle(name: string | null | undefined, email: string | null | undefined): string {
  return name || email || "Account";
}

export const emailBannerText = (deadline: string | null | undefined): string =>
  deadline ? `Confirm by ${formatDeadline(deadline, "long")}` : "Confirm the email";

const LEGACY_TABS: Record<string, string> = {
  account: "/settings/email",
  profile: "/settings/profile",
};

export function legacySettingsPath(tab: string | null | undefined): string | null {
  return (tab && LEGACY_TABS[tab]) || null;
}
