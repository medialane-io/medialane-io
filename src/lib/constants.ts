import { readStringEnv } from "./env";

export { STARKNET_GENESIS_MINT_CONTRACT as MINT_CONTRACT } from "@medialane/sdk";

export const IPFS_GATEWAY = (() => {
  const configured = process.env.NEXT_PUBLIC_PINATA_GATEWAY?.trim();
  if (!configured) return null;
  const withScheme = configured.startsWith("http") ? configured : `https://${configured}`;
  return withScheme.endsWith("/") ? `${withScheme}ipfs/` : `${withScheme}/ipfs/`;
})();

export const EXPLORER_URL =
  readStringEnv(process.env.NEXT_PUBLIC_EXPLORER_URL, "https://voyager.online");

/** "Fund your account" providers for Starknet accounts. Each is off until its key is set. */
export const RAMP_HOST_API_KEY = process.env.NEXT_PUBLIC_RAMP_HOST_API_KEY?.trim() || null;
export const MOONPAY_ENABLED = !!process.env.NEXT_PUBLIC_MOONPAY_PUBLISHABLE_KEY?.trim();
export const APP_URL = readStringEnv(process.env.NEXT_PUBLIC_APP_URL, "https://www.medialane.io");
