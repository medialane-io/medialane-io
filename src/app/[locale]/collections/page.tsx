import { CollectionsPage } from "@medialane/ui";
import { pageMetadata } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";

const title = msg("Collections");
const description = msg("Explore creator collections and the license of each work.");

export const generateMetadata = pageMetadata({
  path: "/collections",
  title,
  description,
  imageAlt: msg("Medialane Collections"),
});

export default function CollectionsRoute() {
  return <CollectionsPage />;
}
