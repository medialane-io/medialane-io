import type { Metadata } from "next";
import { alternates, buildSocialMetadata, buildBreadcrumbJsonLd, socialPage, pageTranslator } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";
import { JsonLd } from "@medialane/ui/json-ld";
import AccountPageClient from "./account-page-client";

export const revalidate = false;

export function generateStaticParams() {
  return [];
}

interface Props {
  params: Promise<{ address: string; locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { address, locale } = await params;
  const short = `${address.slice(0, 8)}…${address.slice(-6)}`;
  const title = `${short} | Profile`;
  const t = await pageTranslator(locale);
  const description = t(msg("See the digital assets and listings of {address}."), { address: short });

  return {
    title,
    description,
    alternates: alternates(`/account/${address}`, locale),
    ...buildSocialMetadata({ title, description, ...socialPage(`/account/${address}`, locale) }),
  };
}

export default async function AccountPage({ params }: Props) {
  const { address } = await params;
  const short = `${address.slice(0, 8)}…${address.slice(-6)}`;

  const jsonLd = buildBreadcrumbJsonLd([
    { name: "Accounts", path: "/accounts" },
    { name: short, path: `/account/${address}` },
  ]);

  return (
    <>
      <JsonLd data={jsonLd} />
      <AccountPageClient />
    </>
  );
}
