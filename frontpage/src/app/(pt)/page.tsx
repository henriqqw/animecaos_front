import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import PageWrapper from "@/components/layout/PageWrapper";
import HomeContent from "@/components/sections/HomeContent";
import { buildLocalizedMetadata, PT_HOME_DESCRIPTION, PT_HOME_TITLE } from "@/lib/seo";

export const metadata: Metadata = buildLocalizedMetadata({
  locale: "pt",
  title: PT_HOME_TITLE,
  absoluteTitle: PT_HOME_TITLE,
  description: PT_HOME_DESCRIPTION,
  keywords: [
    "AnimeCaos",
    "assistir animes online",
    "animes gratis",
    "animes dublados",
    "animes legendados",
    "app de anime",
    "app de anime android",
    "animecaos apk",
    "anime sem anuncios",
  ],
});

export default function HomePage() {
  setRequestLocale("pt");
  return (
    <PageWrapper locale="pt">
      <HomeContent locale="pt" />
    </PageWrapper>
  );
}
