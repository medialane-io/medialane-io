import type { Metadata } from "next";
import { LOCALES, translate, withLocale, type LocaleInfo } from "@medialane/ui/i18n";
import { loadMessages } from "@/i18n/messages";
import { createSeo } from "@medialane/ui/utils/seo";

export const {
  APP_URL,
  absoluteUrl,
  defaultRobots,
  truncateDescription,
  buildSocialMetadata,
  buildBreadcrumbJsonLd,
  buildProductJsonLd,
} = createSeo({ appUrl: "https://medialane.io" });

export function ogLocale(locale: string): string {
  return locale === "pt" ? "pt_BR" : "en_US";
}

/** Translates a msg() sentence, with its {placeholders} filled, into the page's language. */
export async function pageTranslator(locale: string) {
  const messages = await loadMessages(locale);
  return (text: string, vars?: Parameters<typeof translate>[0]["vars"]) => translate({ messages, text, vars });
}

/** The page URL and language for share tags. */
export function socialPage(path: string, locale: string) {
  return { path: withLocale(path, locale), locale: ogLocale(locale) };
}

/** Keeps a page for an item the backend says does not exist out of search results. A failed read (undefined) changes nothing. */
export const NOT_IN_SEARCH: Metadata = { robots: { index: false, follow: true } };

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
      ...(page.social === false ? {} : buildSocialMetadata({ title, description: description ?? "", imageAlt, ...socialPage(page.path, locale) })),
    };
  };
}
