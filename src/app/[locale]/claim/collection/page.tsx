import { pageMetadata } from "@/lib/seo";
import { msg } from "@medialane/ui/i18n";
import { AddToMedialane, PageContainer } from "@medialane/ui";

export const generateMetadata = pageMetadata({
  path: "/claim/collection",
  title: msg("Add to Medialane"),
  description: msg("Request any Starknet NFT collection on Medialane."),
});

export default function AddToMedialanePage() {
  return (
    <PageContainer className="py-24">
      <AddToMedialane />
    </PageContainer>
  );
}
