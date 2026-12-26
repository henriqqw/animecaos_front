import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import SiteDocument from "@/components/layout/SiteDocument";
import { BASE_METADATA, BASE_VIEWPORT } from "@/lib/seo";
import "../globals.css";

export const metadata = BASE_METADATA;
export const viewport = BASE_VIEWPORT;

// Portuguese lives at the root, in the (pt) group. Any other prefix is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: "en" }];
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale !== "en") notFound();

  // Without this next-intl reads the request headers and every page stops being static.
  setRequestLocale(locale);

  return <SiteDocument locale={locale}>{children}</SiteDocument>;
}
