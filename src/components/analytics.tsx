import Script from "next/script";

const GA_ID = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID;

/** Google Analytics is larger than any of the app's own scripts, so it loads once the page is ready to use. */
export function Analytics() {
  if (!GA_ID) return null;
  return (
    <>
      <Script id="analytics-queue" strategy="lazyOnload">
        {`window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag("js", new Date());
gtag("config", "${GA_ID}");`}
      </Script>
      <Script id="analytics" strategy="lazyOnload" src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
    </>
  );
}
