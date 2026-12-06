import type { Metadata } from "next";
import Script from "next/script";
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
            ? "Baixe o instalador completo do AnimeCaos para Windows, com o player e as ferramentas incluídos, sem dependências externas."
            : "Download the complete AnimeCaos Windows installer with the player and tools included, with no external dependencies.",
    });
}

export default async function DownloadPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const isPt = locale === "pt";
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
        description: isPt
            ? "App desktop open source para animes, com trackers AniList e MyAnimeList, Discord Rich Presence e instalador completo para Windows."
            : "Open-source desktop anime app with AniList and MyAnimeList trackers, Discord Rich Presence and a complete Windows installer.",
        publisher: { "@type": "Organization", name: "caosdev", url: "https://caosdev.vercel.app" },
    };

    return (
        <PageWrapper locale={locale}>
            <Script
                id="software-ld"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
            />
            <DownloadContent />
        </PageWrapper>
    );
}
