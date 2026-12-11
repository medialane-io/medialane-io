import { RewardsPage } from "@medialane/ui";
import { pageMetadata } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";

const title = msg("Rewards");
const description = msg("Creating and trading earn XP. The 1% platform fee funds the Creator Fund Airdrop.");

export const generateMetadata = pageMetadata({
  path: "/rewards",
  title,
  description,
});

export default RewardsPage;
