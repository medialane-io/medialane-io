import type { Metadata } from "next";
import { fetchDropMeta, ipfsToHttpServer } from "@/lib/api-server";
import { alternates, buildBreadcrumbJsonLd, buildProductJsonLd, buildSocialMetadata, socialPage, NOT_IN_SEARCH, pageTranslator } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";
import { DropDetailPage } from "@medialane/ui";
import { JsonLd } from "@medialane/ui/json-ld";

export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

interface Props {
  params: Promise<{ contract: string; locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { contract, locale } = await params;
  const [drop, t] = await Promise.all([fetchDropMeta(contract), pageTranslator(locale)]);

  const name        = drop?.name ?? "Collection Drop";
  const description = drop?.description ?? t(msg("Claim {name} directly from the creator."), { name });
  const rawImage    = drop?.image;
  const imageUrl    = rawImage ? ipfsToHttpServer(rawImage) : undefined;

  return {
    title: name,
    description,
    alternates: alternates(`/launchpad/drop/${contract}`, locale),
    ...buildSocialMetadata({ title: name, description, imageUrl, ...socialPage(`/launchpad/drop/${contract}`, locale) }),
    ...(drop === null && NOT_IN_SEARCH),
  };
}

export default async function Page({ params }: Props) {
  const { contract } = await params;
  const drop = await fetchDropMeta(contract);

  const name = drop?.name ?? "Collection Drop";
  const rawImage = drop?.image;
  const imageUrl = rawImage ? ipfsToHttpServer(rawImage) : undefined;

  const jsonLd = [
    buildProductJsonLd({
      name,
      path: `/launchpad/drop/${contract}`,
      description: drop?.description ?? undefined,
      image: imageUrl,
    }),
    buildBreadcrumbJsonLd([
      { name: "Launchpad", path: "/launchpad" },
      { name: "Collection Drop", path: "/launchpad/drop" },
      { name, path: `/launchpad/drop/${contract}` },
    ]),
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <DropDetailPage contract={contract} />
    </>
  );
}
