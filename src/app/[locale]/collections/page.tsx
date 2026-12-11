import { CollectionsPage } from "@medialane/ui";
import { pageMetadata } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";

const title = msg("Collections");
const description = msg("Explore creator collections. Each work carries its license, with authorship protected under international law.");

export const generateMetadata = pageMetadata({
  path: "/collections",
  title,
  description,
  imageAlt: msg("Medialane Collections"),
});

export default function CollectionsRoute() {
  return <CollectionsPage />;
}
