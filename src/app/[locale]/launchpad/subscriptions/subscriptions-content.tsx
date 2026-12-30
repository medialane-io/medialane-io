"use client";

import { ArrowUpRight, EyeOff, Users, Wallet } from "lucide-react";
import { ActionButton, BackButton, PageContainer, PageHeader } from "@medialane/ui";
import { msg, useT } from "@medialane/ui/i18n";

const SERVICE_URL = "https://starknet.medialane.io/launchpad/subscriptions";

const FACTS = [
  { icon: EyeOff, title: msg("Private income"), text: msg("The public can't see how much each subscriber paid, or who they are.") },
  { icon: Wallet, title: msg("Paid directly"), text: msg("Subscribers pay you directly. Medialane never holds the money.") },
  { icon: Users, title: msg("One thing stays public"), text: msg("Anyone with the payment address can count how many people paid it.") },
];

const STEPS = [
  msg("Connect a wallet with a private balance"),
  msg("Set a price and add your content link"),
  msg("Share the page and send each subscriber their link"),
];

export function SubscriptionsContent() {
  const t = useT();
  return (
    <PageContainer variant="narrow" className="space-y-8">
      <PageHeader
        back={<BackButton fallbackHref="/launchpad" />}
        icon={<EyeOff />}
        title={t("Private Subscriptions")}
        subtitle={t("Sell a subscription without the public seeing what you earn from it.")}
      />

      <section className="panel p-6 space-y-4">
        <div className="space-y-1.5">
          <h2 className="text-lg font-semibold">{t("Available on Medialane for Starknet wallets")}</h2>
          <p className="text-sm text-muted-foreground">
            {t("You and your subscribers need a wallet that can send private payments, such as Ready or Bramble. Media Wallet can't do this yet.")}
          </p>
        </div>
        <ActionButton solid big asChild className="w-full sm:w-auto">
          <a href={SERVICE_URL} target="_blank" rel="noopener noreferrer">
            {t("Open Private Subscriptions")} <ArrowUpRight className="h-4 w-4" />
          </a>
        </ActionButton>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {FACTS.map(({ icon: Icon, title, text }) => (
          <div key={title} className="panel p-5 space-y-2">
            <Icon className="h-5 w-5 text-brand-purple" />
            <h3 className="text-sm font-semibold">{t(title)}</h3>
            <p className="text-sm text-muted-foreground">{t(text)}</p>
          </div>
        ))}
      </section>

      <section className="panel p-6 space-y-4">
        <h2 className="text-lg font-semibold">{t("How it works")}</h2>
        <ol className="space-y-3">
          {STEPS.map((step, index) => (
            <li key={step} className="flex items-center gap-3 text-sm">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">{index + 1}</span>
              {t(step)}
            </li>
          ))}
        </ol>
      </section>
    </PageContainer>
  );
}
