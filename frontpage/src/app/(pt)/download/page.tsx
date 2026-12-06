import type { Metadata } from "next";
import Script from "next/script";
import PageWrapper from "@/components/layout/PageWrapper";
import DownloadContent from "@/components/sections/DownloadContent";
import { buildLocalizedMetadata, SITE_URL } from "@/lib/seo";
import { getDisplayedRelease } from "@/lib/release/github";

export const metadata: Metadata = buildLocalizedMetadata({
  locale: "pt",
  pathname: "/download",
  title: "Download do AnimeCaos",
  description: "Baixe o instalador completo do AnimeCaos para Windows, com o player e as ferramentas incluídos, sem dependências externas.",
});

export default async function DownloadPage() {
  const latest = await getDisplayedRelease();

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AnimeCaos",
    operatingSystem: "Windows",
    applicationCategory: "MultimediaApplication",
    softwareVersion: latest.version,
    downloadUrl: `${SITE_URL}/api/download/windows`,
    offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
    description: "App desktop open source para animes, com trackers AniList e MyAnimeList, Discord Rich Presence e instalador completo para Windows.",
    publisher: { "@type": "Organization", name: "caosdev", url: "https://caosdev.vercel.app" },
  };

  return (
    <PageWrapper locale="pt">
      <Script
        id="software-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <DownloadContent />
    </PageWrapper>
  );
}
