import { setRequestLocale } from "next-intl/server";
import SiteDocument from "@/components/layout/SiteDocument";
import { BASE_METADATA, BASE_VIEWPORT } from "@/lib/seo";
import "../globals.css";

export const metadata = BASE_METADATA;
export const viewport = BASE_VIEWPORT;

export default function PtLayout({ children }: { children: React.ReactNode }) {
  // Without this next-intl reads the request headers and every page stops being static.
  setRequestLocale("pt");

  return <SiteDocument locale="pt">{children}</SiteDocument>;
}
