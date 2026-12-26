import { setRequestLocale } from "next-intl/server";
import JsonLd from "@/components/layout/JsonLd";
import PageWrapper from "@/components/layout/PageWrapper";
import DownloadContent from "@/components/sections/DownloadContent";
import { getDisplayedRelease } from "@/lib/release/github";
import { pageMetadata, SITE_URL } from "@/lib/seo";

export const metadata = pageMetadata("en", "download");

export default async function DownloadPage() {
  setRequestLocale("en");
  const latest = await getDisplayedRelease();

  return (
    <PageWrapper locale="en" page="download">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "AnimeCaos",
          operatingSystem: "Windows, Linux, Android",
          applicationCategory: "MultimediaApplication",
          softwareVersion: latest.version,
          downloadUrl: `${SITE_URL}/en/download`,
          offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
          description: "Open-source app to watch and download anime and read manga on Windows, Linux and Android, with AniList and MyAnimeList.",
          publisher: { "@type": "Organization", name: "caosdev", url: "https://caosdev.vercel.app" },
        }}
      />
      <DownloadContent />
    </PageWrapper>
  );
}
