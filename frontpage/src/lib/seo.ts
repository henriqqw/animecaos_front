import type { Metadata } from "next";

export type AppLocale = "pt" | "en";

export const SITE_URL = "https://animecaos.xyz";
export const SITE_NAME = "AnimeCaos";
export const SITE_X_URL = "https://x.com/getanimecaos";
export const SITE_X_HANDLE = "@getanimecaos";
export const PT_HOME_TITLE = "AnimeCaos - Assistir Animes Online Grátis";
export const PT_HOME_DESCRIPTION =
  "Assista e baixe animes sem anúncios no Windows, no Linux e no Android. Leia mangás e acompanhe suas listas do AniList e do MyAnimeList no AnimeCaos.";
export const EN_HOME_TITLE = "AnimeCaos - Watch Anime Online for Free";
export const EN_HOME_DESCRIPTION =
  "Watch and download anime ad-free on Windows, Linux and Android. Read manga and track your AniList and MyAnimeList lists with AnimeCaos.";
const OPEN_GRAPH_LOCALE: Record<AppLocale, string> = {
  pt: "pt_BR",
  en: "en_US",
};

function normalizePathname(pathname = ""): string {
  if (!pathname) return "";
  return pathname.startsWith("/") ? pathname : `/${pathname}`;
}

export function toAppLocale(locale: string): AppLocale {
  return locale === "en" ? "en" : "pt";
}

export function buildLocalizedMetadata({
  locale,
  pathname = "",
  title,
  absoluteTitle,
  description,
  keywords,
}: {
  locale: AppLocale;
  pathname?: string;
  title: string;
  absoluteTitle?: string;
  description: string;
  keywords?: string[];
}): Metadata {
  const path = normalizePathname(pathname);
  // PT is served at root (no /pt prefix); EN keeps /en prefix
  const canonical = locale === "pt" ? `${SITE_URL}${path}` : `${SITE_URL}/en${path}`;
  const finalTitle = absoluteTitle ?? title;
  const image = { url: `${SITE_URL}/og-${locale}.png`, width: 1200, height: 630, alt: SITE_NAME };

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    keywords,
    alternates: {
      canonical,
      languages: {
        pt: `${SITE_URL}${path}`,
        en: `${SITE_URL}/en${path}`,
        "x-default": `${SITE_URL}${path}`,
      },
    },
    openGraph: {
      title: finalTitle,
      description,
      url: canonical,
      siteName: SITE_NAME,
      images: [image],
      type: "website",
      locale: OPEN_GRAPH_LOCALE[locale],
      alternateLocale: [locale === "pt" ? OPEN_GRAPH_LOCALE.en : OPEN_GRAPH_LOCALE.pt],
    },
    twitter: {
      card: "summary_large_image",
      site: SITE_X_HANDLE,
      creator: SITE_X_HANDLE,
      title: finalTitle,
      description,
      images: [image.url],
    },
  };
}

/** Defaults shared by both root layouts; every page overrides them with buildLocalizedMetadata. */
export const BASE_METADATA: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: PT_HOME_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: PT_HOME_DESCRIPTION,
  keywords: [
    "AnimeCaos",
    "assistir animes online",
    "animes gratis",
    "animes dublados",
    "animes legendados",
    "app de anime",
    "app de anime android",
    "anime sem anuncios",
  ],
  robots: { index: true, follow: true },
  alternates: {
    canonical: SITE_URL,
    languages: {
      pt: SITE_URL,
      en: `${SITE_URL}/en`,
      "x-default": SITE_URL,
    },
  },
  openGraph: {
    title: PT_HOME_TITLE,
    description: PT_HOME_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: SITE_X_HANDLE,
    creator: SITE_X_HANDLE,
    title: PT_HOME_TITLE,
    description: PT_HOME_DESCRIPTION,
  },
  verification: {
    google: "jWtvjWsVOFaDn8KdIc4PV5dvtiX_6GwTVNvy3xJ75WQ",
  },
};
