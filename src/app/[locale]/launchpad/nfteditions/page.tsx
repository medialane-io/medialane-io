import { EditionsPage } from "@medialane/ui";
import { pageMetadata } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";

const title = msg("Limited Edition NFT | Launchpad");
const description = msg("Release a work in a set number of copies your audience can collect and resell, each carrying your license.");

export const generateMetadata = pageMetadata({
  path: "/launchpad/nfteditions",
  title,
  description,
});

export default function NFTEditionsPage() {
  return <EditionsPage />;
}
