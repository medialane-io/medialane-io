import { EditionsPage } from "@medialane/ui";
import { pageMetadata } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";

const title = msg("Limited Edition NFT | Launchpad");
const description = msg("Release a work in a set number of copies that collectors can resell, each carrying the creator's license.");

export const generateMetadata = pageMetadata({
  path: "/launchpad/nfteditions",
  title,
  description,
});

export default function NFTEditionsPage() {
  return <EditionsPage />;
}
