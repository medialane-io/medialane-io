import MarketplacePageClient from "./marketplace-page-client";
import { pageMetadata } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";
import { fetchActiveOrders } from "@/lib/api-server";

const title = msg("Marketplace");
const description = msg("Trade and license digital assets with full ownership. Sellers receive 99% of every sale, and each asset carries its license.");

export const generateMetadata = pageMetadata({
  path: "/marketplace",
  title,
  description,
  imageAlt: msg("Medialane Marketplace"),
});

export const dynamic = "force-dynamic";

export default async function MarketplacePage() {
  const initialOrders = await fetchActiveOrders(50);
  return <MarketplacePageClient initialOrders={initialOrders ?? undefined} />;
}
