import { UserFacingError } from "@medialane/ui";

export const ACCOUNT_NOT_READY = "Refresh to continue.";
export const SESSION_REQUIRED = "Secure the account first";

export function requireSignedIn<T>(session: T | null | undefined): asserts session is T {
  if (!session) throw new UserFacingError(SESSION_REQUIRED);
}
