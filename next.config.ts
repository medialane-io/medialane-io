import { resolve } from "node:path";
import type { NextConfig } from "next";
import { securityHeaders } from "@medialane/ui/utils/security-headers";
import { localeRedirects, localeRewrites } from "./src/i18n/locale-routes";

const BACKEND_ORIGIN =
  process.env.NEXT_PUBLIC_MEDIALANE_BACKEND_URL ?? "https://api.medialane.io";

const securityHeaderList = securityHeaders({
  frameAncestors: "'self'",
  permissions: ["camera", "microphone", "geolocation"],
  reportOnly: {
    connectSrc: [BACKEND_ORIGIN, "https://uploads.pinata.cloud", "https://www.google-analytics.com", "https://region1.google-analytics.com", "https://api.moonpay.com"],
  },
});

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["@medialane/ui"],
    globalNotFound: true,
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: localeRewrites(),
      fallback: [],
    };
  },
  async redirects() {
    return [
      { source: "/terms",          destination: "https://docs.medialane.io/guidelines/terms",          permanent: true },
      { source: "/privacy",        destination: "https://docs.medialane.io/guidelines/privacy",        permanent: true },
      { source: "/campaign-terms", destination: "https://docs.medialane.io/guidelines/campaign-terms", permanent: true },
      { source: "/portfolio/remix-offers", destination: "/portfolio/licensing", permanent: true },
      { source: "/creators", destination: "/accounts", permanent: true },
      { source: "/launchpad/memecoin", destination: "/claim/memecoin", permanent: true },
      { source: "/asset/:contract(0x[0-9a-fA-F]+)/:tokenId", destination: "/asset/starknet/:contract/:tokenId", permanent: true },
      { source: "/collections/:contract(0x[0-9a-fA-F]+)",    destination: "/collections/starknet/:contract",    permanent: true },
      { source: "/coins/:address(0x[0-9a-fA-F]+)",           destination: "/coins/starknet/:address",            permanent: true },
      ...localeRedirects(),
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaderList,
      },
    ];
  },
  images: {
    unoptimized: true,
  },
  webpack: (config, { isServer }) => {
    // Next caches which file each @medialane/ui export lives in and never rechecks it,
    // so the build cache has to be tied to the installed version.
    config.cache.buildDependencies.medialaneUi = [resolve("node_modules/@medialane/ui/package.json")];
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        ws: false,
      };
    }
    return config;
  },
};

export default nextConfig;
