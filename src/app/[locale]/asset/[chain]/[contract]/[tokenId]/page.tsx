import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@medialane/ui/json-ld";
import { fetchTokenMeta, fetchCollectionMeta, ipfsToHttpServer } from "@/lib/api-server";
import { absoluteUrl, alternates, truncateDescription, buildSocialMetadata, buildBreadcrumbJsonLd, socialPage, NOT_IN_SEARCH, pageTranslator } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";
import { chainFromSlug } from "@/lib/routes";
import AssetPageClient from "./asset-page-client";

export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

interface Props {
  params: Promise<{ chain: string; contract: string; tokenId: string; locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chain, contract, tokenId, locale } = await params;
  const [token, t] = await Promise.all([fetchTokenMeta(contract, tokenId), pageTranslator(locale)]);

  const name        = token?.metadata?.name ?? `Token #${tokenId}`;
  const description = truncateDescription(token?.metadata?.description ?? t(msg("See this work's license, owner and history, and buy or license it.")));
  const rawImage    = token?.metadata?.image;
  const imageUrl    = rawImage ? ipfsToHttpServer(rawImage) : undefined;
  const path        = `/asset/${chain}/${contract}/${tokenId}`;

  return {
    title: name,
    description,
    alternates: alternates(path, locale),
    ...buildSocialMetadata({ title: name, description, imageUrl, ...socialPage(path, locale) }),
    ...(token === null && NOT_IN_SEARCH),
  };
}

export default async function AssetPage({ params }: Props) {
  const { chain, contract, tokenId } = await params;
  if (!chainFromSlug(chain)) notFound();
  const [token, collection] = await Promise.all([
    fetchTokenMeta(contract, tokenId),
    fetchCollectionMeta(contract),
  ]);
  const name = token?.metadata?.name ?? `Token #${tokenId}`;
  const description = token?.metadata?.description ?? "See this work's license, owner and history, and buy or license it.";
  const imageUrl = ipfsToHttpServer(token?.metadata?.image ?? "");
  const path = `/asset/${chain}/${contract}/${tokenId}`;
  const collectionName = collection?.name ?? "Collection";
  const collectionPath = `/collections/${chain}/${contract}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name,
      description,
      url: absoluteUrl(path),
      ...(imageUrl && { image: imageUrl }),
      identifier: `${contract}/${tokenId}`,
      isAccessibleForFree: true,
      mainEntityOfPage: absoluteUrl(path),
    },
    buildBreadcrumbJsonLd([
      { name: "Marketplace", path: "/marketplace" },
      { name: collectionName, path: collectionPath },
      { name, path },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <AssetPageClient initialToken={token ?? null} initialCollection={collection ?? null} />
    </>
  );
}
