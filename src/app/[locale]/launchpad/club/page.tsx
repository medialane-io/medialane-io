import { ServiceCollectionsPage } from "@medialane/ui";
import { pageMetadata } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";

const title = msg("IP Club");
const description = msg("Run a membership for a community. Members receive its benefits, and the member list stays private.");

export const generateMetadata = pageMetadata({
  path: "/launchpad/club",
  title,
  description,
});

export default function ClubPage() {
  return <ServiceCollectionsPage kind="club" />;
}
