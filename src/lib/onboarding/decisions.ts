import { normalizeWalletAddress } from "@medialane/sdk/starknet";

export type AfterEmailCheck = "send-code" | "register";
export type AfterRegister = "wallet-setup" | "send-code";
export type AfterCode =
  | { type: "finish" }
  | { type: "wallet-setup" }
  | { type: "key-setup"; walletAddress: string }
  | { type: "restore-key"; walletAddress: string };

export const afterEmailCheck = (exists: boolean): AfterEmailCheck => (exists ? "send-code" : "register");

export const afterRegister = (outcome: "created" | "already-exists"): AfterRegister =>
  outcome === "created" ? "wallet-setup" : "send-code";

export function walletStep(
  wallet: { walletAddress: string; needsKeySetup: boolean } | null,
  localOwner: { address: string; onWallet: boolean } | null,
  pendingAddress: string | null = null,
): AfterCode {
  if (!wallet) return { type: "wallet-setup" };
  if (wallet.needsKeySetup) return { type: "key-setup", walletAddress: wallet.walletAddress };
  const isThisWallet = (address: string) => normalizeWalletAddress(address) === normalizeWalletAddress(wallet.walletAddress);
  if (localOwner !== null && localOwner.onWallet && isThisWallet(localOwner.address)) return { type: "finish" };
  if (pendingAddress !== null && isThisWallet(pendingAddress)) return { type: "wallet-setup" };
  return { type: "restore-key", walletAddress: wallet.walletAddress };
}
