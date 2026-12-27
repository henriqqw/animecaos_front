import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import JsonLd from "@/components/layout/JsonLd";
import { fontVariables } from "@/lib/fonts";
import { ReleaseProvider } from "@/lib/release/context";
import { getDisplayedRelease } from "@/lib/release/github";
import { UMAMI_URL } from "@/lib/umami";
import { EN_HOME_DESCRIPTION, PT_HOME_DESCRIPTION, SITE_URL, type AppLocale } from "@/lib/seo";

function buildOrganizationJsonLd(locale: AppLocale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "AnimeCaos",
        url: SITE_URL,
        logo: `${SITE_URL}/wordmark.png`,
        sameAs: [
          "https://github.com/henriqqw/animecaos",
          "https://x.com/getanimecaos",
          "https://www.instagram.com/getanimecaos/",
          "https://caosdev.vercel.app",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "AnimeCaos",
        description: locale === "pt" ? PT_HOME_DESCRIPTION : EN_HOME_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: [locale === "pt" ? "pt-BR" : "en-US"],
      },
    ],
  };
}

/** The whole document around a page. Each language has its own root layout, so <html lang> matches the content. */
export default async function SiteDocument({ locale, children }: { locale: AppLocale; children: React.ReactNode }) {
  const messages = await getMessages({ locale });
  // Resolved on the server so the first paint already shows the current version.
  const release = await getDisplayedRelease();

  return (
    <html lang={locale === "pt" ? "pt-BR" : "en"} className={fontVariables} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {/* public/umami.js is a copy of Umami's own script.js (MIT): one less server to reach. Visits go to UMAMI_URL */}
        <script defer src="/umami.js" data-host-url={UMAMI_URL} data-domains="animecaos.xyz" data-website-id="c82f21ea-7dea-4338-bd1e-579eeb0686f9" />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ReleaseProvider initialRelease={release}>
            <JsonLd data={buildOrganizationJsonLd(locale)} />
            {children}
          </ReleaseProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
