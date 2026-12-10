import type { Metadata } from "next";
import { msg } from "@medialane/ui/i18n";
import { alternates, pageTranslator } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ offerId: string; locale: string }> }): Promise<Metadata> {
  const { offerId, locale } = await params;
  const t = await pageTranslator(locale);
  return {
    title: t(msg("Sponsorship offer")),
    description: t(msg("Review this sponsorship offer and its licensing terms.")),
    alternates: alternates(`/launchpad/sponsorship/${offerId}`, locale),
    robots: { index: false, follow: true },
  };
}

export default function SponsorshipOfferLayout({ children }: { children: React.ReactNode }) {
  return children;
}
