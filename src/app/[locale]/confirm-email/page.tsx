import { Suspense } from "react";
import { pageMetadata } from "@/lib/seo";
import ConfirmEmailContent from "./confirm-email-content";
import { msg } from "@medialane/ui/i18n";

export const generateMetadata = pageMetadata({
  path: "/confirm-email",
  title: msg("Confirm the email"),
  description: msg("Confirm the email to keep the Medialane account."),
  robots: { index: false, follow: false },
  social: false,
});

export default function ConfirmEmailPage() {
  return (
    <Suspense fallback={null}>
      <ConfirmEmailContent />
    </Suspense>
  );
}
