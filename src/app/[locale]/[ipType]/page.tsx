import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { IP_TYPE_DATA, IP_TYPE_DATA_MAP } from "@medialane/ui";
import { IpTypePageClient } from "./ip-type-page-client";
import { alternates, pageTranslator } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";

interface Props {
  params: Promise<{ ipType: string; locale: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return IP_TYPE_DATA.map(({ slug }) => ({ ipType: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ipType, locale } = await params;
  const config = IP_TYPE_DATA_MAP[ipType];
  if (!config) return {};
  const title = config.label;
  const t = await pageTranslator(locale);
  const description = t(msg("Discover {type} from creators, each work with its license and ownership history."), { type: t(config.label) });
  return {
    title,
    description,
    alternates: alternates(`/${ipType}`, locale),
    openGraph: {
      title: `${title} | Medialane`,
      description,
      url: `/${ipType}`,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `Medialane ${config.label}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Medialane`,
      description,
      images: ["/og-image.jpg"],
    },
  };
}

export default async function IpTypePage({ params }: Props) {
  const { ipType } = await params;
  const config = IP_TYPE_DATA_MAP[ipType];
  if (!config) notFound();

  return <IpTypePageClient slug={ipType} />;
}
