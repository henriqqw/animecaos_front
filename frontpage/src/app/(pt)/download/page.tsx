import { setRequestLocale } from "next-intl/server";
import JsonLd from "@/components/layout/JsonLd";
import PageWrapper from "@/components/layout/PageWrapper";
import DownloadContent from "@/components/sections/DownloadContent";
import { getDisplayedRelease } from "@/lib/release/github";
import { pageMetadata, SITE_URL } from "@/lib/seo";

export const metadata = pageMetadata("pt", "download");

export default async function DownloadPage() {
  setRequestLocale("pt");
  const latest = await getDisplayedRelease();

  return (
    <PageWrapper locale="pt" page="download">
      <JsonLd
        data={{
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
        }}
      />
      <DownloadContent />
    </PageWrapper>
  );
}
