import { describe, expect, test } from "bun:test";
import { LOCALES, LOCALE_COOKIE, resolveLocale } from "@medialane/ui/i18n";
import { getPathMatch } from "next/dist/shared/lib/router/utils/path-match";
import { matchHas, prepareDestination } from "next/dist/shared/lib/router/utils/prepare-destination";
import type { Redirect, Rewrite } from "next/dist/lib/load-custom-routes";
import nextConfig from "../../next.config";
import { localeRedirects } from "./locale-routes";

interface Visit {
  cookie?: string;
  acceptLanguage?: string;
}

function firstMatch<T extends Redirect | Rewrite>(routes: T[], path: string, visit: Visit) {
  const req = {
    headers: visit.acceptLanguage ? { "accept-language": visit.acceptLanguage } : {},
    cookies: visit.cookie ? { [LOCALE_COOKIE]: visit.cookie } : {},
  };
  for (const route of routes) {
    const params = getPathMatch(route.source, { strict: true, removeUnnamedParams: true })(path);
    if (!params) continue;
    const conditions = matchHas(req as never, {}, route.has, route.missing);
    if (!conditions) continue;
    const { newUrl } = prepareDestination({
      appendParamsToQuery: false,
      destination: route.destination,
      params: { ...params, ...conditions },
      query: {},
    });
    return { route, destination: newUrl };
  }
  return null;
}

async function redirected(path: string, visit: Visit = {}) {
  const match = firstMatch(await nextConfig.redirects!(), path, visit);
  if (!match) return null;
  return { status: match.route.permanent ? 308 : 307, location: match.destination };
}

async function rewritten(path: string) {
  const rewrites = await nextConfig.rewrites!();
  if (Array.isArray(rewrites)) throw new Error("expected rewrite phases");
  return firstMatch(rewrites.afterFiles ?? [], path, {})?.destination ?? null;
}

describe("language redirects", () => {
  test("an unprefixed page with no cookie and no header is not redirected", async () => {
    expect(await redirected("/marketplace")).toBeNull();
    expect(await redirected("/")).toBeNull();
  });

  test("/en pages redirect to the unprefixed path", async () => {
    expect(await redirected("/en")).toEqual({ status: 308, location: "/" });
    expect(await redirected("/en/marketplace")).toEqual({ status: 308, location: "/marketplace" });
    expect(await redirected("/en/asset/starknet/0x1/2")).toEqual({ status: 308, location: "/asset/starknet/0x1/2" });
  });

  test("a double slash after the language cannot redirect off the site", async () => {
    const result = await redirected("/en//evil.com");
    expect(result?.location.startsWith("//") ?? false).toBe(false);
  });

  test("a prefixed page keeps its language", async () => {
    expect(await redirected("/pt/marketplace", { acceptLanguage: "en", cookie: "en" })).toBeNull();
  });

  test("a pt header redirects to the prefixed path", async () => {
    expect(await redirected("/marketplace", { acceptLanguage: "pt-BR,pt;q=0.9" })).toEqual({ status: 307, location: "/pt/marketplace" });
    expect(await redirected("/", { acceptLanguage: "pt-BR" })).toEqual({ status: 307, location: "/pt" });
  });

  test("a pt cookie redirects to the prefixed path", async () => {
    expect(await redirected("/asset/starknet/0x1/2", { cookie: "pt" })).toEqual({ status: 307, location: "/pt/asset/starknet/0x1/2" });
  });

  test("the language cookie wins over the header", async () => {
    expect(await redirected("/marketplace", { acceptLanguage: "pt", cookie: "en" })).toBeNull();
    expect(await redirected("/marketplace", { acceptLanguage: "en-US", cookie: "pt" })).toEqual({ status: 307, location: "/pt/marketplace" });
  });

  test("API routes, build files and public files are never redirected", async () => {
    for (const path of ["/api/proxy/v1/tokens", "/api/session", "/_next/static/chunks/a.js", "/favicon.ico", "/.well-known/webauthn"]) {
      expect(await redirected(path, { cookie: "pt", acceptLanguage: "pt" })).toBeNull();
    }
  });

  test("with English as the only language nothing is redirected away from English", () => {
    const englishOnly = localeRedirects(LOCALES.filter(({ code }) => code === "en"));
    expect(firstMatch(englishOnly, "/marketplace", { acceptLanguage: "pt", cookie: "pt" })).toBeNull();
  });

  test("the chosen language matches the shared resolver for browser headers", async () => {
    const headers = [
      "pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7",
      "en-US,en;q=0.9,pt;q=0.8",
      "fr-FR,fr;q=0.9,pt;q=0.8",
      "es-ES,es;q=0.9",
      "de-DE, en-US;q=0.7, pt;q=0.3",
      "PT-pt",
      "pt",
      "ptx-yz,en",
      "*",
      "en",
    ];
    for (const acceptLanguage of headers) {
      for (const cookie of [undefined, "en", "pt", "fr"]) {
        const expected = resolveLocale({ pathname: "/marketplace", cookie, acceptLanguage }).redirectTo ?? null;
        const actual = (await redirected("/marketplace", { acceptLanguage, cookie }))?.location ?? null;
        expect({ acceptLanguage, cookie, location: actual }).toEqual({ acceptLanguage, cookie, location: expected });
      }
    }
  });
});

describe("English routing", () => {
  test("unprefixed pages are served from /en", async () => {
    expect(await rewritten("/")).toBe("/en");
    expect(await rewritten("/marketplace")).toBe("/en/marketplace");
    expect(await rewritten("/asset/starknet/0x1/2")).toBe("/en/asset/starknet/0x1/2");
    expect(await rewritten("/apiary")).toBe("/en/apiary");
  });

  test("API routes, build files and public files are left alone", async () => {
    for (const path of ["/api/proxy/v1/tokens", "/api/session", "/_next/static/chunks/a.js", "/favicon.ico", "/.well-known/webauthn"]) {
      expect(await rewritten(path)).toBeNull();
    }
  });

  test("every offered language is left alone", async () => {
    for (const { code } of LOCALES) {
      expect(await rewritten(`/${code}`)).toBeNull();
      expect(await rewritten(`/${code}/marketplace`)).toBeNull();
    }
  });
});
