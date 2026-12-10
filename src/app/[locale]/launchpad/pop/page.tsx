import { PopPage } from "@medialane/ui";
import { pageMetadata } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";

const title = msg("POP Protocol");
const description = msg("Give attendees a lasting certificate that proves they were there.");

export const generateMetadata = pageMetadata({
  path: "/launchpad/pop",
  title,
  description,
});

export default function PopRoute() {
  return <PopPage />;
}
