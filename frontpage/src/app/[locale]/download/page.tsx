import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import JsonLd from "@/components/layout/JsonLd";
import PageWrapper from "@/components/layout/PageWrapper";
import DownloadContent from "@/components/sections/DownloadContent";
import { buildLocalizedMetadata, SITE_URL, toAppLocale } from "@/lib/seo";
import { getDisplayedRelease } from "@/lib/release/github";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const locale = toAppLocale((await params).locale);
    const isPt = locale === "pt";

    return buildLocalizedMetadata({
        locale,
        pathname: "/download",
        title: isPt ? "Download do AnimeCaos" : "AnimeCaos Download",
        description: isPt
            ? "Baixe o AnimeCaos para Windows, Linux e Android. Instalador completo, AppImage e APK oficiais, grátis e sem anúncios."
            : "Download AnimeCaos for Windows, Linux and Android. Official installer, AppImage and APK, free and with no ads.",
    });
}

export default async function DownloadPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    setRequestLocale(locale);
    const isPt = locale === "pt";
    const latest = await getDisplayedRelease();

    const softwareJsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "AnimeCaos",
        operatingSystem: "Windows, Linux, Android",
        applicationCategory: "MultimediaApplication",
        softwareVersion: latest.version,
        downloadUrl: `${SITE_URL}/en/download`,
        offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
        description: isPt
            ? "App open source para assistir e baixar animes e ler mangás no Windows, no Linux e no Android, com AniList e MyAnimeList."
            : "Open-source app to watch and download anime and read manga on Windows, Linux and Android, with AniList and MyAnimeList.",
        publisher: { "@type": "Organization", name: "caosdev", url: "https://caosdev.vercel.app" },
    };

    return (
        <PageWrapper locale={locale}>
            <JsonLd data={softwareJsonLd} />
            <DownloadContent />
        </PageWrapper>
    );
}
