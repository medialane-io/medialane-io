import { SubscriptionsContent } from "./subscriptions-content";
import { pageMetadata } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";

const title = msg("Private Subscriptions");
const description = msg("Sell a subscription without the public seeing what you earn from it.");

export const generateMetadata = pageMetadata({ path: "/launchpad/subscriptions", title, description });

export default function SubscriptionsPage() {
  return <SubscriptionsContent />;
}
