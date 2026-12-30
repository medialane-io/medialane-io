import { BASE_APP_ALLOW, MEDIA_WALLET_ALLOW, PUBLIC_CACHEABLE_GETS, extendAllow } from "@medialane/sdk";

const IO_ROUTES: Record<string, RegExp[]> = {
  GET: [
    /^coins\/claims$/,
  ],
  POST: [
    /^auth\/email\/(register-account|confirm)$/,
    /^paymaster\/invoke\/cosign$/,
    /^reports$/,
    /^users\/me\/(generate-wallet|wallet\/key)$/,
    /^users\/me\/sign-out-other-devices$/,
  ],
};

export const ALLOW = extendAllow(extendAllow(BASE_APP_ALLOW, MEDIA_WALLET_ALLOW), IO_ROUTES);

export const CACHEABLE_GETS = PUBLIC_CACHEABLE_GETS;

export function isPathAllowed(method: string, path: string): boolean {
  return (ALLOW[method.toUpperCase()] ?? []).some((re) => re.test(path));
}
