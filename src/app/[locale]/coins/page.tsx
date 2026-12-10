import { CoinsMount } from "./coins-mount";
import { pageMetadata } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";

const title = msg("Coins");
const description = msg("Buy and trade creator coins to support the creators you follow.");

export const generateMetadata = pageMetadata({
  path: "/coins",
  title,
  description,
  imageAlt: msg("Coins"),
});

export default function CoinsPage() {
  return <CoinsMount />;
}
