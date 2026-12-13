import { HomePage } from "@/components/home";
import { pageMetadata } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";
import { fetchFeaturedCollections } from "@/lib/api-server";

const title = msg("Medialane Creator Launchpad & NFT Marketplace");
const description = msg("Create and trade digital assets with privacy by design. Creators and owners receive 99% of every sale.");

export const generateMetadata = pageMetadata({
  path: "/",
  title,
  description,
  imageAlt: msg("Medialane"),
});

export const dynamic = "force-dynamic";

export default async function Page() {
  const featured = await fetchFeaturedCollections(3);
  return <HomePage initialFeatured={featured ?? undefined} />;
}
