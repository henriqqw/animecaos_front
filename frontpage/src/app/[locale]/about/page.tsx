import { setRequestLocale } from "next-intl/server";
import PageWrapper from "@/components/layout/PageWrapper";
import AboutContent from "@/components/sections/AboutContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "about");

export default function AboutPage() {
  setRequestLocale("en");
  return (
    <PageWrapper locale="en" page="about">
      <AboutContent />
    </PageWrapper>
  );
}
