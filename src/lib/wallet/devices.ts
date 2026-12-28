import type { SealedOwner } from "@medialane/sdk/starknet";
import { mediaWallet } from "./client";

export const removeDevice = (sealed: SealedOwner, ownerGuid: string) => mediaWallet.removeDevice(sealed, ownerGuid);
