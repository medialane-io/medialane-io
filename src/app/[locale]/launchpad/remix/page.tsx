import { RemixBrowsePage } from "@medialane/ui";
import { pageMetadata } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";

const title = msg("NFT Remix | Launchpad");
const description = msg("Create a new work from an existing one. It gets its own license and credits the original creator.");

export const generateMetadata = pageMetadata({
  path: "/launchpad/remix",
  title,
  description,
});

export default function RemixPage() {
  return <RemixBrowsePage />;
}
