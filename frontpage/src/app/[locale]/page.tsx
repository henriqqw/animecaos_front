import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import PageWrapper from "@/components/layout/PageWrapper";
import HomeContent from "@/components/sections/HomeContent";
import { buildLocalizedMetadata, EN_HOME_DESCRIPTION, EN_HOME_TITLE } from "@/lib/seo";

export const metadata: Metadata = buildLocalizedMetadata({
  locale: "en",
  title: EN_HOME_TITLE,
  absoluteTitle: EN_HOME_TITLE,
  description: EN_HOME_DESCRIPTION,
  keywords: ["AnimeCaos", "watch anime", "anime download", "anime player", "free anime", "desktop anime player", "android anime app", "animecaos apk", "ad-free anime"],
});

export default function HomePage() {
  setRequestLocale("en");
  return (
    <PageWrapper locale="en">
      <HomeContent locale="en" />
    </PageWrapper>
  );
}
