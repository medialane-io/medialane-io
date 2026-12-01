import type { NextConfig } from "next";
import { DEFAULT_LOCALE, LOCALES } from "@medialane/ui/i18n";
import { securityHeaders } from "@medialane/ui/utils/security-headers";

const BACKEND_ORIGIN =
  process.env.NEXT_PUBLIC_MEDIALANE_BACKEND_URL ?? "https://api.medialane.io";

const UNLOCALIZED_SEGMENTS = ["api", "_next", ...LOCALES.map(({ code }) => code)].join("|");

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
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: "/", destination: `/${DEFAULT_LOCALE}` },
        {
          source: `/:first((?!(?:${UNLOCALIZED_SEGMENTS})(?:/|$))[^/.]+)/:rest*`,
          destination: `/${DEFAULT_LOCALE}/:first/:rest*`,
        },
      ],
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
