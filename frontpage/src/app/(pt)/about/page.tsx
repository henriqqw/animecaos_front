import { setRequestLocale } from "next-intl/server";
import PageWrapper from "@/components/layout/PageWrapper";
import AboutContent from "@/components/sections/AboutContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("pt", "about");

export default function AboutPage() {
  setRequestLocale("pt");
  return (
    <PageWrapper locale="pt" page="about">
      <AboutContent />
    </PageWrapper>
  );
}
