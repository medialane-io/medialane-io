import { DropsPage } from "@medialane/ui";
import { pageMetadata } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";

const title = msg("NFT Drop");
const description = msg("Release a collection with claim windows and an allowlist, free or at a set price.");

export const generateMetadata = pageMetadata({
  path: "/launchpad/drop",
  title,
  description,
});

export default function DropPage() {
  return <DropsPage />;
}
