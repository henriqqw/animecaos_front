import { setRequestLocale } from "next-intl/server";
import SiteDocument from "@/components/layout/SiteDocument";
import { BASE_METADATA } from "@/lib/seo";
import "../globals.css";

export const metadata = BASE_METADATA;

export default function PtLayout({ children }: { children: React.ReactNode }) {
  // Without this next-intl reads the request headers and every page stops being static.
  setRequestLocale("pt");

  return <SiteDocument locale="pt">{children}</SiteDocument>;
}
