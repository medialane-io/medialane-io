import { SponsorshipContent } from "./sponsorship-content";
import { pageMetadata } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";

const title = msg("IP Sponsorship");
const description = msg("Receive sponsorship offers for your work and agree on licensing terms with each sponsor.");

export const generateMetadata = pageMetadata({
  path: "/launchpad/sponsorship",
  title,
  description,
});

export default function SponsorshipPage() {
  return <SponsorshipContent />;
}
