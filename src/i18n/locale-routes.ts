import type { Redirect, Rewrite } from "next/dist/lib/load-custom-routes";
import { DEFAULT_LOCALE, LOCALE_COOKIE, LOCALES, type LocaleInfo } from "@medialane/ui/i18n";

const anyOf = (values: readonly string[]) => `(?:${values.join("|")})`;

const caseless = (value: string) => value.replace(/[a-z]/gi, (char) => `[${char.toLowerCase()}${char.toUpperCase()}]`);

function pageSource(codes: readonly string[]) {
  return `/:first((?!${anyOf(["api", "_next", ...codes])}(?:/|$))[^/.]+)/:rest*`;
}

function prefers(code: string, codes: readonly string[]) {
  const offered = caseless(anyOf(codes));
  const skipped = `(?:\\s*(?!\\s)(?!${offered}(?:[-;,\\s]|$))[^,]*,)*`;
  return `${skipped}\\s*${caseless(code)}(?:[-;\\s][^,]*)?(?:,.*)?`;
}

export function localeRewrites(locales: readonly LocaleInfo[] = LOCALES): Rewrite[] {
  const codes = locales.map(({ code }) => code);
  return [
    { source: "/", destination: `/${DEFAULT_LOCALE}` },
    { source: pageSource(codes), destination: `/${DEFAULT_LOCALE}/:first/:rest*` },
  ];
}

export function localeRedirects(locales: readonly LocaleInfo[] = LOCALES): Redirect[] {
  const codes = locales.map(({ code }) => code);
  const others = codes.filter((code) => code !== DEFAULT_LOCALE);
  const page = pageSource(codes);
  const toLocale = (code: string, condition: Pick<Redirect, "has" | "missing">): Redirect[] => [
    { source: "/", destination: `/${code}`, permanent: false, ...condition },
    { source: page, destination: `/${code}/:first/:rest*`, permanent: false, ...condition },
  ];

  return [
    { source: `/${DEFAULT_LOCALE}`, destination: "/", permanent: true },
    { source: `/${DEFAULT_LOCALE}/:rest*`, destination: "/:rest*", permanent: true },
    ...others.flatMap((code) =>
      toLocale(code, { has: [{ type: "cookie", key: LOCALE_COOKIE, value: caseless(code) }] }),
    ),
    ...others.flatMap((code) =>
      toLocale(code, {
        has: [{ type: "header", key: "accept-language", value: prefers(code, codes) }],
        missing: [{ type: "cookie", key: LOCALE_COOKIE, value: caseless(anyOf(codes)) }],
      }),
    ),
  ];
}
