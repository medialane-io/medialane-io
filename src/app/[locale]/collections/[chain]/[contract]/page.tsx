import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@medialane/ui/json-ld";
import { fetchCollectionMeta, ipfsToHttpServer } from "@/lib/api-server";
import { absoluteUrl, alternates, truncateDescription, buildSocialMetadata, buildBreadcrumbJsonLd, socialPage, NOT_IN_SEARCH, pageTranslator } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";
import { chainFromSlug } from "@/lib/routes";
import CollectionPageClient from "./collection-page-client";

export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

interface Props {
  params: Promise<{ chain: string; contract: string; locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chain, contract, locale } = await params;
  const [col, t] = await Promise.all([fetchCollectionMeta(contract), pageTranslator(locale)]);

  const name        = col?.name ?? "Collection";
  const description = truncateDescription(
    col?.description ?? t(msg("Browse the works in {name} and see the license for each one."), { name })
  );
  const rawImage    = col?.image;
  const imageUrl    = rawImage ? ipfsToHttpServer(rawImage) : undefined;
  const path        = `/collections/${chain}/${contract}`;

  return {
    title: name,
    description,
    alternates: alternates(path, locale),
    ...buildSocialMetadata({ title: name, description, imageUrl, ...socialPage(path, locale) }),
    ...(col === null && NOT_IN_SEARCH),
  };
}

export default async function CollectionPage({ params }: Props) {
  const { chain, contract } = await params;
  if (!chainFromSlug(chain)) notFound();
  const col = await fetchCollectionMeta(contract);
  const name = col?.name ?? "Collection";
  const description = col?.description ?? `Browse the works in ${name} and see the license for each one.`;
  const imageUrl = ipfsToHttpServer(col?.image ?? "");
  const path = `/collections/${chain}/${contract}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name,
      description,
      url: absoluteUrl(path),
      ...(imageUrl && { image: imageUrl }),
      mainEntity: {
        "@type": "CreativeWorkSeries",
        name,
        description,
        ...(imageUrl && { image: imageUrl }),
        ...(col?.totalSupply != null && { numberOfItems: col.totalSupply }),
      },
    },
    buildBreadcrumbJsonLd([
      { name: "Collections", path: "/collections" },
      { name, path },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <CollectionPageClient />
    </>
  );
}
