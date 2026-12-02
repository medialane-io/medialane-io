import type { Metadata } from "next";
import { Inter, Urbanist } from "next/font/google";
import "@medialane/ui/styles";
import "./[locale]/globals.css";
import { DEFAULT_LOCALE, I18nProvider } from "@medialane/ui/i18n";
import { loadMessages } from "@/i18n/messages";
import { PageNotFound } from "@/components/page-not-found";

const inter = Inter({ subsets: ["latin"], display: "swap" });
const urbanist = Urbanist({ subsets: ["latin"], display: "swap", variable: "--font-display" });

export const metadata: Metadata = { title: "Page not found | Medialane", robots: { index: false } };

export default async function GlobalNotFound() {
  const messages = await loadMessages(DEFAULT_LOCALE);
  return (
    <html lang={DEFAULT_LOCALE} suppressHydrationWarning>
      <body className={`${inter.className} ${urbanist.variable}`}>
        <I18nProvider locale={DEFAULT_LOCALE} messages={messages}>
          <PageNotFound />
        </I18nProvider>
      </body>
    </html>
  );
}
