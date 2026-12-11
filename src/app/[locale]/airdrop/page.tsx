import { pageMetadata } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";
import { AirdropContent } from "@/components/airdrop/airdrop-content";

const title = msg("Creator's Airdrop");
const description = msg("Earn XP by creating and trading, and share in the Creator Fund until July 2027.");

export const generateMetadata = pageMetadata({
  path: "/airdrop",
  title,
  description,
});

export default function AirdropPage() {
  return <AirdropContent />;
}
