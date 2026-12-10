import { redirect } from "next/navigation";
import { withLocale, msg } from "@medialane/ui/i18n";
import { pageMetadata } from "@/lib/seo";
import { legacySettingsPath } from "@/lib/settings/rows";
import SettingsHomePage from "@/components/settings/pages/home-page";

const title = msg("Account settings");
const description = msg("Profile and account settings.");

export const generateMetadata = pageMetadata({
  path: "/settings",
  title,
  description,
  robots: { index: false, follow: false },
});

export default async function SettingsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const { locale } = await params;
  const legacy = legacySettingsPath((await searchParams).tab);
  if (legacy) redirect(withLocale(legacy, locale));
  return <SettingsHomePage />;
}
