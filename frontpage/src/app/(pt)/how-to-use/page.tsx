import { setRequestLocale } from "next-intl/server";
import PageWrapper from "@/components/layout/PageWrapper";
import HowToContent from "@/components/sections/HowToContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("pt", "howto");

export default function HowToPage() {
  setRequestLocale("pt");
  return (
    <PageWrapper locale="pt" page="howto">
      <HowToContent />
    </PageWrapper>
  );
}
