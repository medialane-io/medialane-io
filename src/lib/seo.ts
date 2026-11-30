import type { Metadata } from "next";
import { LOCALES, translate, withLocale, type LocaleInfo } from "@medialane/ui/i18n";
import { loadMessages } from "@/i18n/messages";
import { createSeo } from "@medialane/ui/utils/seo";

export type { BreadcrumbItem } from "@medialane/ui/utils/seo";

export const {
  APP_URL,
  absoluteUrl,
  defaultRobots,
  truncateDescription,
  buildSocialMetadata,
  buildBreadcrumbJsonLd,
  buildProductJsonLd,
} = createSeo({ appUrl: process.env.NEXT_PUBLIC_APP_URL || "https://medialane.io" });

export function alternates(path: string, locale: string, locales: readonly LocaleInfo[] = LOCALES): Metadata["alternates"] {
  const languages: Record<string, string> = { "x-default": absoluteUrl(path) };
  for (const { code } of locales) languages[code] = absoluteUrl(withLocale(path, code));
  return { canonical: absoluteUrl(withLocale(path, locale)), languages };
}

export function pageMetadata(page: {
  path: string;
  title: string;
  description?: string;
  imageAlt?: string;
  robots?: Metadata["robots"];
  social?: boolean;
}) {
  return async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
    const { locale } = await params;
    const messages = await loadMessages(locale);
    const t = (text?: string) => (text === undefined ? undefined : translate({ messages, text }));
    const title = t(page.title) as string;
    const description = t(page.description);
    const imageAlt = t(page.imageAlt);
    return {
      title,
      ...(description !== undefined && { description }),
      alternates: alternates(page.path, locale),
      ...(page.robots && { robots: page.robots }),
      ...(page.social === false ? {} : buildSocialMetadata({ title, description: description ?? "", imageAlt })),
    };
  };
}
