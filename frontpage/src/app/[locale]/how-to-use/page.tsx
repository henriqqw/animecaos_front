import { setRequestLocale } from "next-intl/server";
import PageWrapper from "@/components/layout/PageWrapper";
import HowToContent from "@/components/sections/HowToContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "howto");

export default function HowToPage() {
  setRequestLocale("en");
  return (
    <PageWrapper locale="en" page="howto">
      <HowToContent />
    </PageWrapper>
  );
}
