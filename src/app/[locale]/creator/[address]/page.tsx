import { redirect } from "next/navigation";
import { msg, withLocale } from "@medialane/ui/i18n";
import type { Metadata } from "next";
import { JsonLd } from "@medialane/ui/json-ld";
import { fetchCreatorProfile, ipfsToHttpServer } from "@/lib/api-server";
import { absoluteUrl, alternates, truncateDescription, buildSocialMetadata, buildBreadcrumbJsonLd, socialPage, NOT_IN_SEARCH, pageTranslator } from "@/lib/seo";
import CreatorUsernamePageClient from "./creator-username-client";
import { profileIdentity } from "@medialane/ui";

export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

interface Props {
  params: Promise<{ address: string; locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { address, locale } = await params;

  if (address.startsWith("0x") || address.startsWith("0X")) {
    return { title: `${address.slice(0, 8)}…` };
  }

  const [profile, t] = await Promise.all([fetchCreatorProfile(address), pageTranslator(locale)]);
  const { identity: name } = profileIdentity({
    username: profile?.username ?? address,
    name: profile?.name,
    walletAddress: profile?.walletAddress,
  });
  const bio = profile?.bio ?? t(msg("See what {name} creates and collects."), { name });
  const description = truncateDescription(bio);
  const path = `/creator/${address}`;
  const imageUrl = profile?.avatarImage ? ipfsToHttpServer(profile.avatarImage) : undefined;
  const social = buildSocialMetadata({ title: name, description, imageUrl, imageAlt: name, ...socialPage(path, locale) });

  return {
    title: name,
    description,
    alternates: alternates(path, locale),
    ...social,
    openGraph: { ...social.openGraph, type: "profile" },
    ...(profile === null && NOT_IN_SEARCH),
  };
}

export default async function CreatorPage({ params }: Props) {
  const { address, locale } = await params;

  if (address.startsWith("0x") || address.startsWith("0X")) {
    redirect(withLocale(`/account/${address}`, locale));
  }

  const profile = await fetchCreatorProfile(address);
  const { identity: name } = profileIdentity({
    username: profile?.username ?? address,
    name: profile?.name,
    walletAddress: profile?.walletAddress,
  });
  const bio = profile?.bio ?? `See what ${name} creates and collects.`;
  const path = `/creator/${address}`;
  const image = ipfsToHttpServer(profile?.avatarImage || "");
  const sameAs = [profile?.websiteUrl, profile?.twitterUrl].filter(Boolean);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      name: `${name} | Medialane`,
      url: absoluteUrl(path),
      mainEntity: {
        "@type": "Person",
        name,
        description: bio,
        url: absoluteUrl(path),
        ...(image && { image }),
        ...(sameAs.length > 0 && { sameAs }),
      },
    },
    buildBreadcrumbJsonLd([
      { name: "Accounts", path: "/accounts" },
      { name, path },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <CreatorUsernamePageClient username={address} />
    </>
  );
}
