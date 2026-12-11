import { JourneyContent } from "@medialane/ui";
import { pageMetadata } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";

const title = msg("Levels and badges");
const description = msg("Levels and badges on Medialane.");

export const generateMetadata = pageMetadata({
  path: "/journey",
  title,
  description,
});

export default function JourneyPage() {
  return <JourneyContent startHint={msg("Create or trade to start earning XP.")} />;
}
