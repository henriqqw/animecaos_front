import { setRequestLocale } from "next-intl/server";
import PageWrapper from "@/components/layout/PageWrapper";
import ContactContent from "@/components/sections/ContactContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("en", "contact");

export default function ContactPage() {
  setRequestLocale("en");
  return (
    <PageWrapper locale="en" page="contact">
      <ContactContent />
    </PageWrapper>
  );
}
