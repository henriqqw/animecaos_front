import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import JsonLd from "@/components/layout/JsonLd";
import PageWrapper from "@/components/layout/PageWrapper";
import DownloadContent from "@/components/sections/DownloadContent";
import { buildLocalizedMetadata, SITE_URL } from "@/lib/seo";
import { getDisplayedRelease } from "@/lib/release/github";

export const metadata: Metadata = buildLocalizedMetadata({
  locale: "pt",
  pathname: "/download",
  title: "Download do AnimeCaos",
  description: "Baixe o AnimeCaos para Windows, Linux e Android. Instalador completo, AppImage e APK oficiais, grátis e sem anúncios.",
});

export default async function DownloadPage() {
  setRequestLocale("pt");
  const latest = await getDisplayedRelease();

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AnimeCaos",
    operatingSystem: "Windows, Linux, Android",
    applicationCategory: "MultimediaApplication",
    softwareVersion: latest.version,
    downloadUrl: `${SITE_URL}/download`,
    offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
    description: "App open source para assistir e baixar animes e ler mangás no Windows, no Linux e no Android, com AniList e MyAnimeList.",
    publisher: { "@type": "Organization", name: "caosdev", url: "https://caosdev.vercel.app" },
  };

  return (
    <PageWrapper locale="pt">
      <JsonLd data={softwareJsonLd} />
      <DownloadContent />
    </PageWrapper>
  );
}
