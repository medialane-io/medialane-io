"use client";

import {
  Award, Pencil, Trophy, EyeOff, Sparkles, KeyRound, Globe, Lock,
  ShieldCheck, Radio, Zap, Shuffle, Package, Gem, Fingerprint, Rocket,
  ShoppingBag,
} from "lucide-react";
import { ConnectAccount, type ValueProp } from "@medialane/ui";
import { msg } from "@medialane/ui/i18n";
import { appWallet } from "@/lib/wallet/client";

const VALUE_PROPS: ValueProp[] = [
  { label: msg("Own NFTs"), icon: Award },
  { label: msg("Privacy by design"), icon: EyeOff },
  { label: msg("Self custody"), icon: KeyRound },
  { label: msg("Worldwide protection"), icon: ShieldCheck },
  { label: msg("Asset provenance"), icon: Fingerprint },
  { label: msg("Censorship resistant"), icon: Radio },
  { label: msg("Create freely"), icon: Pencil },
  { label: msg("Free to mint"), icon: Sparkles },
  { label: msg("Get rewarded"), icon: Trophy },
  { label: msg("Global markets"), icon: Globe },
  { label: msg("Immutable contracts"), icon: Lock },
  { label: msg("Sponsored transactions"), icon: Zap },
  { label: msg("Remix"), icon: Shuffle },
  { label: msg("Limited Edition NFTs"), icon: Package },
  { label: msg("Creator's Fund"), icon: Gem },
  { label: msg("Creator Launchpad"), icon: Rocket },
  { label: msg("NFT Marketplace"), icon: ShoppingBag },
];

export default function ConnectPage() {
  return <ConnectAccount wallet={appWallet} newAccounts="register" home="/" valueProps={VALUE_PROPS} />;
}
