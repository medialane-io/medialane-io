"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { SignInFlow } from "@medialane/ui";
import { GenesisMintCard, type GenesisMintCopy } from "@/components/genesis-mint-card";
import { useT, msg } from "@medialane/ui/i18n";
import { appWallet } from "@/lib/wallet/client";

export function AirdropEventCard() {
  const t = useT();
  const [errored, setErrored] = useState(false);
  const src = "/genesis.jpg";
  return (
    <div className="relative">
      <div className="relative rounded-2xl overflow-hidden aspect-square w-full bg-card">
        {errored ? (
          <div className="w-full h-full bg-muted flex flex-col items-center justify-center gap-3">
            <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center">
              <ImageIcon className="h-7 w-7 text-primary/40" />
            </div>
            <p className="text-xs text-muted-foreground font-medium">{t("Medialane Airdrop")}</p>
          </div>
        ) : (

          <Image
            src={src}
            alt={t("Medialane Creator's Airdrop")}
            fill
            className="object-cover"
            onError={() => setErrored(true)}
          />
        )}
      </div>
    </div>
  );
}

const COPY: GenesisMintCopy = {
  preparing: msg("Preparing the record…"),
  submitting: msg("Confirming participation…"),
  noAccount: msg("Account not found."),
  notStarted: msg("Airdrop has not started yet."),
  ready: msg("Mint the passport"),
  claim: msg("Claim a spot"),
  claimUnavailable: msg("Airdrop not started yet"),
  working: msg("Registering participation…"),
  wait: msg("Please wait…"),
  steps: [msg("Preparing the record"), "Submitting", "Confirmed"],
  successTitle: msg("Participation confirmed"),
  successBody: msg("Participation confirmed."),
  create: "Create",
  explore: "Explore",
  again: msg("Mint again"),
  failedTitle: msg("Could not complete"),
  retry: msg("Try again"),
};

function SignedOut() {
  const t = useT();
  return (
    <div className="w-full max-w-sm space-y-2.5">
      <SignInFlow wallet={appWallet} newAccounts="register" />
      <p className="text-xs text-muted-foreground">{t("Takes about 10 seconds.")}</p>
    </div>
  );
}

export function GenesisMint() {
  return <GenesisMintCard copy={COPY} signedOut={<SignedOut />} />;
}
