import { BASE_APP_ALLOW, PUBLIC_CACHEABLE_GETS, extendAllow } from "@medialane/sdk";

const IO_ROUTES: Record<string, RegExp[]> = {
  GET: [
    /^auth\/email\/exists$/,
    /^coins\/claims$/,
    /^users\/me$/,
    /^users\/me\/wallet\/recovery$/,
    /^wallet-activity$/,
  ],
  POST: [
    /^auth\/email\/(request-code|verify-code|register-account|confirm)$/,
    /^paymaster\/(invoke|deploy)\/(build|execute)$/,
    /^paymaster\/invoke\/cosign$/,
    /^reports$/,
    /^users\/me\/(generate-wallet|email|wallet|wallet\/key|wallet\/recover-with-key)$/,
    /^users\/me\/sign-out-other-devices$/,
    /^users\/me\/support$/,
    /^users\/me\/wallet\/recovery(\/complete)?$/,
  ],
};

export const ALLOW = extendAllow(BASE_APP_ALLOW, IO_ROUTES);

export const CACHEABLE_GETS = PUBLIC_CACHEABLE_GETS;

export function isPathAllowed(method: string, path: string): boolean {
  return (ALLOW[method.toUpperCase()] ?? []).some((re) => re.test(path));
}
