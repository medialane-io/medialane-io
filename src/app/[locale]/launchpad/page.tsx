import { LaunchpadContent } from "./launchpad-content";
import { pageMetadata } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";

const title = msg("Launchpad");
const description = msg("Turn creative work into drops, editions, tickets and memberships, each with its own license.");

export const generateMetadata = pageMetadata({
  path: "/launchpad",
  title,
  description,
});

export default function LaunchpadPage() {
  return <LaunchpadContent />;
}
