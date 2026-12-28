"use client";

import { ThemeProvider } from "next-themes";
import { Provider as TooltipProvider } from "@radix-ui/react-tooltip";
import { useEffect } from "react";
import { SelfFundConsentDialog, setUploadDiagnosticsReporter, MedialaneAppProvider, IpfsGatewayFallback } from "@medialane/ui";
import { OnboardingGate } from "@/components/wallet/onboarding-gate";
import { Analytics } from "@/components/analytics";
import { AppShell } from "@/components/app-shell";
import { IPFS_GATEWAY } from "@/lib/constants";
import { walletConsent } from "@/lib/wallet/client";
import { sendUploadDiagnostics } from "@/lib/upload-diagnostics";
import { useAppAdapter } from "@/lib/use-app-adapter";

function AppAdapter({ children }: { children: React.ReactNode }) {
  return <MedialaneAppProvider value={useAppAdapter()}>{children}</MedialaneAppProvider>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    setUploadDiagnosticsReporter(sendUploadDiagnostics);
    return () => setUploadDiagnosticsReporter(null);
  }, []);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <TooltipProvider delayDuration={300}>
        <Analytics />
        <IpfsGatewayFallback primary={IPFS_GATEWAY} />
        <AppAdapter>
          <OnboardingGate />
          <AppShell>{children}</AppShell>
        </AppAdapter>
        <SelfFundConsentDialog consent={walletConsent} />
      </TooltipProvider>
    </ThemeProvider>
  );
}
