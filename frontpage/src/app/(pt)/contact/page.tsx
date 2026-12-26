import { setRequestLocale } from "next-intl/server";
import PageWrapper from "@/components/layout/PageWrapper";
import ContactContent from "@/components/sections/ContactContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("pt", "contact");

export default function ContactPage() {
  setRequestLocale("pt");
  return (
    <PageWrapper locale="pt" page="contact">
      <ContactContent />
    </PageWrapper>
  );
}
